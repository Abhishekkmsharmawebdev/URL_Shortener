# 🚀 URL Shortener

A full-stack **URL Shortener** application that lets you create, manage, and track shortened links with a clean, modern user interface. Built with **HTML, CSS, JavaScript/React, Node.js/Express, and MongoDB**—this project seamlessly combines robust backend logic with an intuitive frontend experience.

---

## 🌟 Features

- **Instant URL Shortening:** Quickly generate short links for any website.
- **User-Friendly Frontend:** Responsive and attractive interface for easy link management.
- **Link Analytics:** Track clicks and usage statistics for each shortened URL.
- **Custom Aliases:** Choose personalized short links for better branding and recall.
- **Secure & Reliable:** Built with Express and MongoDB for fast and secure performance.
- **RESTful API:** Backend endpoints for integrating shortening functionality in other apps.

---

## 🛠️ Tech Stack

### Frontend
- **HTML5 / CSS3:** Clean, adaptable layouts and styling.
- **JavaScript / React:** Dynamic UI, smooth user interactions.

### Backend
- **Node.js / Express:** Fast, scalable REST APIs.
- **MongoDB:** Persistent, efficient data storage for links and analytics.

---

## ⚡ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Abhishekkmsharmawebdev/URL_Shortener.git
cd URL_Shortener
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add your MongoDB URI:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

### 4. Start the Server

```bash
npm start
```

### 5. Access the Application

Open your browser and navigate to [http://localhost:5000](http://localhost:5000)





---

## 📚 API Endpoints

- `POST /api/shorten` – Create a new short URL
- `GET /:shortId` – Redirect to the original URL
- `GET /api/analytics/:shortId` – Get analytics data for a short URL

---

## 💡 How It Works

1. **Frontend**: User enters a long URL and (optionally) a custom alias.
2. **Backend**: Node.js/Express receives the request, generates a unique short link, and stores it in MongoDB.
3. **Redirection**: When a short link is visited, the backend redirects to the original URL and updates analytics.
4. **Analytics**: View statistics for each link directly in the dashboard.

---

## ✨ Contributing

Contributions are welcome! Feel free to fork the repo, submit issues, or open pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🙌 Acknowledgements

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [React](https://react.dev/)
- [EJS](https://ejs.co/)

---

> Made with ❤️ by [Abhishekkmsharmawebdev](https://github.com/Abhishekkmsharmawebdev)
