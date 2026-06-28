import { useEffect, useState } from "react";

function Home() {

    const [time, setTime] = useState(new Date());

    useEffect(() => {

        const timer = setInterval(() => {

            setTime(new Date());

        }, 1000);

        return () => clearInterval(timer);

    }, []);

    const hour = time.getHours();

    let greeting = "Good Evening 🌙";

    if (hour < 12) {

        greeting = "Good Morning ☀️";

    }

    else if (hour < 17) {

        greeting = "Good Afternoon 🌤";

    }

    return (

        <div className="home">

            <div className="welcome-box">

                <h1>{greeting}</h1>

                <h2 className="student-name">

                    DASARI L A K PAVAN KUMAR

                </h2>

                <p>B.Tech 3rd Year • CS & IT Department</p>

                <h3 className="clock">

                    {time.toLocaleTimeString()}

                </h3>

            </div>

            <div className="stats">

                <div className="stat-card">

                    <div className="icon">📚</div>

                    <h2>6</h2>

                    <p>Courses</p>

                </div>

                <div className="stat-card">

                    <div className="icon">💻</div>

                    <h2>12</h2>

                    <p>Projects</p>

                </div>

                <div className="stat-card">

                    <div className="icon">⭐</div>

                    <h2>8.79</h2>

                    <p>CGPA</p>

                </div>

            </div>

            <div className="hero-card">

                <h2>🚀 React Learning Journey</h2>

                <p>

                    Building modern web applications using ReactJS,

                    React Router, JSX, Components and Virtual DOM.

                </p>

                <button className="hero-btn">

                    Explore My Projects →

                </button>

            </div>
            <div className="dashboard-grid">

                <div className="dashboard-card">
                    <div className="card-icon">📅</div>
                    <h3>Attendance</h3>
                    <h2>92%</h2>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">📝</div>
                    <h3>Assignments</h3>
                    <h2>14</h2>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">🏆</div>
                    <h3>Certificates</h3>
                    <h2>8</h2>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">🔥</div>
                    <h3>Coding Streak</h3>
                    <h2>35 Days</h2>
                </div>

            </div>

            <div className="quote-card">

                <h2>💡 Daily Motivation</h2>

                <p>

                    "Dream Big. Work Hard. Stay Consistent."

                </p>

            </div>

            <div className="contact-card">

                <h2>📞 Contact Me</h2>

                <div className="social-links">

                    <a
                        href="https://github.com/PavanKumarDasari86886"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>

                    <a
                        href="https://www.linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                    >
                        LinkedIn
                    </a>

                    <a href="mailto:student@gmail.com">

                        Email

                    </a>

                </div>


            </div>
            <div className="notification-card">

                <h2>🔔 Latest Notifications</h2>

                <ul>

                    <li>✅ React Assignment Submitted</li>

                    <li>📚 Web Development Lab Tomorrow</li>

                    <li>🏆 CGPA Updated : 8.79</li>

                    <li>🎉 Welcome to Student Dashboard</li>

                </ul>

            </div>
            <div className="calendar-card">

                <h2>📅 Academic Calendar</h2>

                <h3>June 2026</h3>

                <p>📚 Mid Exams : 10 June</p>

                <p>💻 React Lab : 14 June</p>

                <p>🏆 Project Review : 22 June</p>

                <p>🎉 Semester Break : 30 June</p>

            </div>
            <div className="action-grid">

                <button className="action-btn">
                    📚 View Courses
                </button>

                <button className="action-btn">
                    💻 Projects
                </button>

                <button className="action-btn">
                    📝 Assignments
                </button>

                <button className="action-btn">
                    📞 Contact
                </button>

            </div>

        </div>

    );

}

export default Home;