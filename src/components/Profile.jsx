import background from './../Image/content/background.png';
import './../App.css';

const Profile = () => {
    return (<div className='content'>
      <img src ={background} className='backgroundStyle' alt="background"/>
        <div>
            avatar + description
        </div>
        <div>
            my posts
          <div>
              New post
          </div>
          <div>
              Post 1
          </div>
          <div>
              Post 2
          </div>
        </div>  
    </div>
    );
}

export default Profile;