import "./Home.css"
import homeImg from "../assets/home.png"

const Home = () => {
    return (
        <div className = "home">
            <div className = "text">
            <h1>
                Hi, I'm Evelyn!
            </h1>
                        </div>
            <div className="image">
                <div className = "bio">
                    <p>
                        I'm an undergraduate at the Georgia Institute of Technology majoring in Computer Engineering, with concentrations in cybersecurity and distributed systems & software design. I got into computer engineering because I'm interested in how hardware and software intersect. I'm drawn to cybersecurity because I think it will stay a stable field, with a need for people who can navigate the changes brought by AI and emerging technologies. In the Robotic Musicianship Lab under Gil Weinberg, I've worked on the web interface for Shimon, a marimba-playing robot.
                    </p>
                    <p>
                        On campus, I'm the IT Director at WREK Radio and a senior developer in the iOS Club. Outside of classes, I enjoy listening to music, reading and trying new restaurants.
                    </p>
                </div>
                <img className="homePic" src={homeImg} alt = "Evelyn in NY"/>
            </div>
        </div>
    );
};

export default Home;