import profile from "../assets/profile.png";

function Profile() {
    return (
        <div className="profile-page">

            {/* Profile Card */}

            <div className="profile-card">

                <img
                    src={profile}
                    alt="Profile"
                    className="profile-image"
                />

                <h1>DASARI L A K PAVAN KUMAR</h1>

                <h3>B.Tech 3rd Year • CS & IT</h3>

                <div className="profile-info">

                    <p><strong>🎓 University:</strong> KL University</p>

                    <p><strong>📚 Department:</strong> CS & IT</p>

                    <p><strong>📈 CGPA:</strong> 8.79</p>

                    <p><strong>📧 Email:</strong> student@gmail.com</p>

                    <p><strong>📍 Location:</strong> Andhra Pradesh</p>

                </div>

            </div>

            {/* Achievement Card */}

            <div className="achievement-card">

                <h2>🏆 Achievements</h2>

                <div className="achievement">
                    🥇 CGPA : 8.79
                </div>

                <div className="achievement">
                    💻 Built Student Dashboard using ReactJS
                </div>

                <div className="achievement">
                    🌐 Web Development Projects
                </div>

                <div className="achievement">
                    ☕ Java Programming
                </div>

                <div className="achievement">
                    📱 Flutter Development
                </div>

                <div className="achievement">
                    ⚛ React Router & Components
                </div>

                <div className="achievement">
                    🚀 Git & GitHub
                </div>

                <div className="achievement">
                    🎯 Strong Problem Solving
                </div>

            </div>

        </div>
    );
}

export default Profile;