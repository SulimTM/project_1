import style from'./Post.module.css';

const Post = () => {
    return (
        <div сlassName={style.Post}>
                    <div className={style.item}>
                        <img src="https://yt3.googleusercontent.com/xVv9Y3kVzAW2VmzYdHtY9i2IE-jz7Jz7l5ype93YKxnJh00yVBPg8ndwfhmIsUB9ALNxEtPUhg=s900-c-k-c0x00ffffff-no-rj" alt="" />
                        <span> Привет</span>
                        <div> 
                            <span>like</span>
                        </div>
                    </div>
            
        </div>  
    );
}

export default Post;