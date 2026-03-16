import Login from "./Login";
import MyDashboard from "./MyDashboard";

const Check = ({ isLoggedIn }) => {

    if (isLoggedIn) {
        return <MyDashboard />;
    } else {
        return <Login />;
    }   
};

export default Check;