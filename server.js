const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3009;

// Middleware
app.use(cors());
app.use(express.json());

const USER_INFO = {
    full_name: "Ujjwal Aggarwal", 
    birth_date: "23012003", 
    email: "ujjwal.aggarwal2022@vitstudent.ac.in", 
    roll_number: "22BCE3499" 
};


function processArray(data) {
    const response = {
        is_success: true,
        user_id: `${USER_INFO.full_name}_${USER_INFO.birth_date}`,
        email: USER_INFO.email,
        roll_number: USER_INFO.roll_number,
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: "0",
        concat_string: ""
    };

    let numericSum = 0;
    let alphabetChars = [];

    try {
        data.forEach(item => {
            const str = String(item);
            
            // Check if it's a number
            if (!isNaN(str) && !isNaN(parseFloat(str)) && str.trim() !== '') {
                const num = parseInt(str);
                numericSum += num;
                
                if (num % 2 === 0) {
                    response.even_numbers.push(str);
                } else {
                    response.odd_numbers.push(str);
                }
            }
            // Check if it's alphabetic
            else if (/^[a-zA-Z]+$/.test(str)) {
                response.alphabets.push(str.toUpperCase());
                // Collect individual characters for concatenation
                for (let char of str) {
                    alphabetChars.push(char.toLowerCase());
                }
            }
            // Everything else is considered special character
            else {
                response.special_characters.push(str);
            }
        });

        response.sum = String(numericSum);

        // Create concatenation string in reverse order with alternating caps
        if (alphabetChars.length > 0) {
            alphabetChars.reverse();
            response.concat_string = alphabetChars
                .map((char, index) => index % 2 === 0 ? char.toUpperCase() : char.toLowerCase())
                .join('');
        }

    } catch (error) {
        response.is_success = false;
        console.error('Error processing array:', error);
    }

    return response;
}

// GET endpoint for basic info (optional, for testing)
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1,
        message: "API is working! Use POST method to process data."
    });
});

// POST endpoint as per requirements
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' should be an array."
            });
        }

        const result = processArray(data);
        res.status(200).json(result);

    } catch (error) {
        console.error('Error in POST /bfhl:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        error: "Endpoint not found"
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        is_success: false,
        error: "Internal server error"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
