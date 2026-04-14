async function testRegistration() {
    try {
        const response = await fetch('http://localhost:5000/api/auth/register-citizen', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: 'Test Citizen',
                mobileNumber: '9123456783',
                aadhaarNumber: '123456789012',
                password: 'password123'
            })
        });

        const data = await response.json();

        if (response.ok) {
            console.log('Success:', data);
        } else {
            console.error('Error Status:', response.status);
            console.error('Error Data:', data);
        }
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testRegistration();
