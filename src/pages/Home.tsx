import { Link, useNavigate } from "react-router-dom";

const Home = () => {

  const navigate = useNavigate();

  function logout(){
    localStorage.clear();
    navigate("/")
  }

  return (
    <section>
      <h1 className="text-5xl">Welcome to Homepage</h1>
      <Link className="bg-light-orange border-dark-orange border py-2 px-3 rounded" to={"/login"}><button>Login</button></Link>
      <Link onClick={logout} className="bg-light-orange text-red-500 border-dark-orange border py-2 px-3 rounded" to={"/login"}><button>Logout</button></Link>
    </section>
  );
};

export default Home;
