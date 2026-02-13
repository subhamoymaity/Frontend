const WelcomeMessege = ({ onGetPostsClick }) => {
  return (
    <center className="welcome-messege">
      <div>
        <h2>Welcome to DummyJson Post App!</h2>
      </div>
      <button className="btn btn-primary"
      onClick={onGetPostsClick}
      >get posts from server</button>
    </center>
  );
};

export default WelcomeMessege;
