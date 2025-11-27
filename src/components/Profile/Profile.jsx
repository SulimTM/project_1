import background from './../../Image/content/background.png';
import MyPosts from './myPosts/myPosts.jsx';
import style from'./profile.module.css';

const Profile = () => {
    return (<div className={style.content}>
      <img src ={background} className='backgroundStyle' alt="background"/>
        <div>
            avatar + description
        </div>
        <MyPosts />
    </div>
    )
}

export default Profile;