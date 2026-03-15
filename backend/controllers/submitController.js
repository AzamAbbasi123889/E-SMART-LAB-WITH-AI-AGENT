const axios = require('axios');
const { getDB } = require('../config/db');

exports.submitCode = async (req, res) => {
    try {
        const { problemId, code, language_id } = req.body;
        const userId = req.user.userId;

        // 1. Fetch Problem from Firestore
        const problemDoc = await getDB().collection('problems').doc(problemId).get();
        if (!problemDoc.exists) {
            return res.status(404).json({ message: "Problem not found" });
        }
        
        const problemData = problemDoc.data();
        const testCases = problemData.testCases || [];
        
        if (testCases.length === 0) {
            return res.status(400).json({ message: "No test cases found for this problem" });
        }

        // We will test against the first test case for simplicity, 
        // or loop through all if multiple test cases exist.
        // Let's run Judge0 on the first testcase.
        let allPassed = true;
        let results = [];

        for (const testCase of testCases) {
            const judgePayload = {
                source_code: code,
                language_id: language_id,
                stdin: testCase.input,
                expected_output: testCase.output
            };

            const response = await axios.post('https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true', judgePayload, {
                headers: {
                    'Content-Type': 'application/json',
                    // Fallback to public free url if no rapidAPI key provided
                    // Normally requires rapidAPI key. We use public host as fallback for now 
                    // (Note: Judge0 free API URL might require 'X-RapidAPI-Key' depending on the tier. 
                    // Using standard public instance for demo, if applicable)
                }
            }).catch(async err => {
                // If the rapidapi fails, fallback to standard CE URL without rapidapi
                return await axios.post('http://130.211.243.68:2358/submissions?base64_encoded=false&wait=true', judgePayload);
            });

            const currentResult = response.data;
            const status = currentResult.status.description;

            results.push({
                input: testCase.input,
                expectedOutput: testCase.output,
                actualOutput: currentResult.stdout || currentResult.stderr || currentResult.compile_output,
                status: status
            });

            if (status !== 'Accepted') {
                allPassed = false;
            }
        }

        // Save submission to Firebase
        const submissionRecord = {
            userId,
            problemId,
            code,
            language_id,
            result: allPassed ? 'Pass' : 'Fail',
            details: results,
            timestamp: new Date()
        };

        const resultRef = await getDB().collection('submissions').add(submissionRecord);

        res.json({
            message: "Code execution finished",
            submissionId: resultRef.id,
            passed: allPassed,
            details: results
        });

    } catch (err) {
        console.error("Submission Error:", err);
        res.status(500).json({ message: "Server error during code submission", error: err.message });
    }
};
