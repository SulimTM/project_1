import background from './../Image/content/background.png';
import style from'./profile.module.css';

const Profile = () => {
    return (<div className={style.content}>
      <img src ={background} className='backgroundStyle' alt="background"/>
        <div>
            avatar + description
        </div>
        <div>
            my posts
            <div>
                <div >
                    New post
                </div >
                <div className='posts'> 
                    <div className={style.item}>
                        Post 1
                    </div>
                    <div className={style.item}>
                        Post 2
                    </div>
                </div>
            </div>
        </div>  
    </div>
    );
}

export default Profile;