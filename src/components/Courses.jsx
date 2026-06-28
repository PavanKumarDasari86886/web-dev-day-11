function Courses() {
    return (
        <div className="courses-page">

            <h1 className="page-title">📚 My Courses</h1>

            <div className="course-grid">

                <div className="course-card">
                    <h2>🌐 Web Development</h2>
                    <p>HTML • CSS • JavaScript • React</p>

                    <div className="progress">
                        <div className="progress-fill" style={{ width: "90%" }}></div>
                    </div>

                    <span>90% Completed</span>
                </div>

                <div className="course-card">
                    <h2>☕ Java Programming</h2>
                    <p>Core Java • OOP • Collections</p>

                    <div className="progress">
                        <div className="progress-fill" style={{ width: "85%" }}></div>
                    </div>

                    <span>85% Completed</span>
                </div>

                <div className="course-card">
                    <h2>🗄 Database Management</h2>
                    <p>SQL • MySQL • JDBC</p>

                    <div className="progress">
                        <div className="progress-fill" style={{ width: "80%" }}></div>
                    </div>

                    <span>80% Completed</span>
                </div>

                <div className="course-card">
                    <h2>☁ Cloud Computing</h2>
                    <p>AWS • Azure • GCP</p>

                    <div className="progress">
                        <div className="progress-fill" style={{ width: "75%" }}></div>
                    </div>

                    <span>75% Completed</span>
                </div>

                <div className="course-card">
                    <h2>📱 Mobile App Development</h2>
                    <p>Flutter • Dart</p>

                    <div className="progress">
                        <div className="progress-fill" style={{ width: "70%" }}></div>
                    </div>

                    <span>70% Completed</span>
                </div>

                <div className="course-card">
                    <h2>🤖 Artificial Intelligence</h2>
                    <p>Python • Machine Learning</p>

                    <div className="progress">
                        <div className="progress-fill" style={{ width: "65%" }}></div>
                    </div>

                    <span>65% Completed</span>
                </div>

            </div>

        </div>
    );
}

export default Courses;