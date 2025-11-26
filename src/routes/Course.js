import { Link } from "react-router-dom";

export default function Courses() {
  return (
    
        <div className="container">
          <h1>Our Courses</h1>
    
          <div className="courses-container">
            <Link to="/courses/webdev">
              <div className="card-box">Web Development</div>
            </Link>
    
            <Link to="/courses/data-analytics">
              <div className="card-box">Data Analytics</div>
            </Link>
          </div>
        </div>
      );
  
}
