import { Link } from 'react-router-dom';

const Homepage = () => {
    return (
        <div>
            <h1>Welcome to the Bookstore</h1>
            <p>This is the home page of the bookstore application</p>
            <p>Explore our collection of books and find your next read!</p>
            
            <div style={{ marginTop: '20px' }}>
                <Link to="/books" style={{ marginRight: '10px' }}>Go to Book List</Link>
               
            </div>
        </div>
    );
};

export default Homepage;
