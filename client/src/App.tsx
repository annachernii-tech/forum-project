import { useEffect, useState } from "react";

import { API } from "./api";

interface Post {
  id: number;
  title: string;
  content: string;
  locked: boolean;
  comments?: Comment[];
}

interface Comment {
  id: number;
  text: string;
}

function App() {
  const [posts, setPosts] = useState<Post[]>([]);

  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [postData, setPostData] = useState({
    title: "",
    content: "",
  });

  const [commentText, setCommentText] =
    useState("");

  /*
    REGISTER
  */
  const register = async () => {
    await fetch(`${API}/auth/register`, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(registerData),
    });

    alert("Registered");
  };

  /*
    LOGIN
  */
  const login = async () => {
    await fetch(`${API}/auth/login`, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      credentials: "include",

      body: JSON.stringify(loginData),
    });

    alert("Logged in");

    getPosts();
  };

  /*
    GET POSTS
  */
  const getPosts = async () => {
    const res = await fetch(
      `${API}/posts`,
      {
        credentials: "include",
      }
    );

    const data = await res.json();

    setPosts(data);
  };

  /*
    CREATE POST
  */
  const createPost = async () => {
    await fetch(`${API}/posts`, {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      credentials: "include",

      body: JSON.stringify(postData),
    });

    setPostData({
      title: "",
      content: "",
    });

    getPosts();
  };

  /*
    ADD COMMENT
  */
  const addComment = async (
    postId: number
  ) => {
    await fetch(
      `${API}/posts/${postId}/comments`,
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          text: commentText,
        }),
      }
    );

    setCommentText("");

    getPosts();
  };

  /*
    LOCK POST
  */
  const lockPost = async (
    postId: number
  ) => {
    await fetch(
      `${API}/posts/${postId}/lock`,
      {
        method: "PATCH",

        credentials: "include",
      }
    );

    getPosts();
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div>
      <h1>Forum</h1>

      <hr />

      <h2>Register</h2>

      <input
        placeholder="username"
        value={registerData.username}
        onChange={(e) =>
          setRegisterData({
            ...registerData,
            username: e.target.value,
          })
        }
      />

      <input
        placeholder="email"
        value={registerData.email}
        onChange={(e) =>
          setRegisterData({
            ...registerData,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="password"
        value={registerData.password}
        onChange={(e) =>
          setRegisterData({
            ...registerData,
            password: e.target.value,
          })
        }
      />

      <button onClick={register}>
        Register
      </button>

      <hr />

      <h2>Login</h2>

      <input
        placeholder="email"
        value={loginData.email}
        onChange={(e) =>
          setLoginData({
            ...loginData,
            email: e.target.value,
          })
        }
      />

      <input
        type="password"
        placeholder="password"
        value={loginData.password}
        onChange={(e) =>
          setLoginData({
            ...loginData,
            password: e.target.value,
          })
        }
      />

      <button onClick={login}>
        Login
      </button>

      <hr />

      <h2>Create Post</h2>

      <input
        placeholder="title"
        value={postData.title}
        onChange={(e) =>
          setPostData({
            ...postData,
            title: e.target.value,
          })
        }
      />

      <textarea
        placeholder="content"
        value={postData.content}
        onChange={(e) =>
          setPostData({
            ...postData,
            content: e.target.value,
          })
        }
      />

      <button onClick={createPost}>
        Create Post
      </button>

      <hr />

      <h2>Posts</h2>

      {posts.map((post) => (
        <div
          className="post"
          key={post.id}
        >
          <h3>{post.title}</h3>

          <p>{post.content}</p>

          <p>
            Locked:
            {post.locked
              ? " Yes"
              : " No"}
          </p>

          <button
            onClick={() =>
              lockPost(post.id)
            }
          >
            Lock Post
          </button>

          <h4>Comments</h4>

          {post.comments?.map(
            (comment) => (
              <div key={comment.id}>
                {comment.text}
              </div>
            )
          )}

          {!post.locked && (
            <>
              <input
                placeholder="comment"
                value={commentText}
                onChange={(e) =>
                  setCommentText(
                    e.target.value
                  )
                }
              />

              <button
                onClick={() =>
                  addComment(post.id)
                }
              >
                Add Comment
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;