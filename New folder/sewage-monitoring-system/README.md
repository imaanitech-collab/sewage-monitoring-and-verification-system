# Sewage Monitoring & Management System

A user-friendly web application for reporting sewage issues. The system automatically detects the user's location, provides address information, and sends reports via SMS with Google Maps links.

## Features

- **User-Friendly Interface**: Simple form design accessible to users with minimal computer knowledge
- **Automatic Location Detection**: Uses browser geolocation to get user's current position
- **Address Lookup**: Reverse geocodes coordinates to provide readable addresses
- **Google Maps Integration**: Includes clickable links to view locations on Google Maps
- **SMS Reporting**: Sends detailed reports via SMS using Twilio
- **Responsive Design**: Works on desktop and mobile devices

## Setup Instructions

1. **Clone or download** the project files.

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Set up environment variables**:
   - Copy `.env.example` to `.env`
   - Fill in your Twilio credentials:
     - `TWILIO_ACCOUNT_SID`: Your Twilio Account SID
     - `TWILIO_AUTH_TOKEN`: Your Twilio Auth Token
     - `TWILIO_PHONE_NUMBER`: Your Twilio phone number
     - `RECIPIENT_PHONE_NUMBER`: The phone number to receive SMS reports
   - Get a Google Maps API key and add it to `GOOGLE_MAPS_API_KEY`

4. **Update the API key in `public/script.js`**:
   - Replace `'YOUR_GOOGLE_MAPS_API_KEY'` with your actual Google Maps API key

5. **Start the server**:
   ```
   npm start
   ```

6. **Open your browser** and navigate to `http://localhost:3000`

## Usage

1. Allow location access when prompted by the browser
2. Describe the sewage issue in the text area
3. Click "Send Report" to submit
4. The system will send an SMS with the report details, address, and Google Maps link

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **SMS Service**: Twilio API
- **Maps**: Google Maps API
- **Styling**: Custom CSS with modern design principles

## Security Notes

- Never commit your `.env` file with real credentials to version control
- In a production environment, implement proper authentication and rate limiting
- Consider using HTTPS for secure data transmission

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the MIT License.
