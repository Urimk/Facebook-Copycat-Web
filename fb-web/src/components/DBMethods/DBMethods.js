import { useState, createContext } from "react";
import { useNavigate } from "react-router-dom";

export const DBContext = createContext();
export const DBMethods = ({ children }) => {
    const [postsList, setPostList] = useState([]);
    var userToken = "";
    const [nightMode, changeNightMode] = useState(false);
    const baseUrl = 'http://localhost:3001/api'
    const navigate = useNavigate()

    //db methods
    const addUser = async function (user, usernameExist) {
        var response = await fetch(baseUrl + '/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(user),

        });
        if (!response.ok) {
            throwHttpError('register', usernameExist);
            return false;
        }
        return true;
    };

    const getUser = async function (userId) {
        const userToken = localStorage.getItem('userToken');
        var response = await fetch(baseUrl + '/users/' + userId, {
            headers: {
                Authorization: `Bearer ${userToken}`,
            }
        })
        if (!response.ok) {
            throwHttpError(response.status);
        }
        response = await response.json();
        return response;
    }

    const editUser = async function (user) {
        const userToken = localStorage.getItem('userToken');
        var response = await fetch(baseUrl + '/users/' + user.userId, {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${userToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(user)
        })
        if (!response.ok) {
            throwHttpError()
        }
    }

    const addPost = async function (post, userId) {
        const userToken = localStorage.getItem('userToken');
        const response = await fetch(baseUrl + "/users/" + userId + "/posts", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${userToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(post),
        })
        if (response.status == 403) {
            // http forbidden- a url in this post was blocked
            alert('The post was not submitted because it contained a blocked url');
            return;
        }
        if (!response.ok) {
            throwHttpError(response.status);
        }
        const data = await response.json();
        post.postId = data.postId;
        setPostList((prevPostsList) => [...prevPostsList, post]);
        console.log(postsList);

    };

    const removePost = function (post) {
        const userToken = localStorage.getItem('userToken');
        fetch(baseUrl + "/users/" + post.authorId + "/posts/" + post.postId, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${userToken}`,
            },
        })
            .then(response => {
                if (response.ok) {
                    const updatedPosts = postsList.filter(
                        (oldpost) => oldpost.postId != post.postId);
                    setPostList(updatedPosts);
                }
                else {
                    throwHttpError(response.status);
                }
            })
            .catch(catchHttpError)
    };

    const addComment = function (comment, post) {
        const userToken = localStorage.getItem('userToken');
        fetch(baseUrl + '/users/' + post.authorId + '/posts/' + post.postId + '/comments', {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${userToken}`,
            },
            body: JSON.stringify(comment),
        })
            .then(response => {
                if (!response.ok) {
                    //make sure response was ok
                    throwHttpError(response.status);
                }
                return response.json();
            })
            .then(data => {
                comment.commentId = data.commentId;
                const updatedPost = postsList.find((oldPost) => oldPost.postId == post.postId);
                if (updatedPost) {
                    // add 1 to highest comment id and give the new id to the new comment
                    const updatedComments = updatedPost.comments;
                    updatedComments.push(comment);
                    updatedPost.comments = updatedComments;
                    const updatedPosts = postsList.map(
                        post => post.postId == updatedPost.postId ? updatedPost : post
                    );
                    setPostList(updatedPosts);
                }
            })
            .catch(catchHttpError)
    };

    const editComment = function (editedComment, fatherPost) {
        const userToken = localStorage.getItem('userToken');
        fetch(baseUrl + '/users/' + fatherPost.authorId + '/posts/' + fatherPost.postId + '/comments/' + editComment.commentId, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${userToken}`,
            },
            body: JSON.stringify(editComment),
        })
            .then(response => {
                if (!response.ok) {
                    throwHttpError(response.status);
                }
                //response was ok, modify displayed comments
                var updatedPost = postsList.find((post) => post.postId == fatherPost.postId);
                const updatedComments = updatedPost.comments.map((comment) =>
                    comment.commentId == editedComment.commentId ? editedComment : comment
                );
                updatedPost.comments = updatedComments;
                const updatedPosts = postsList.map(
                    post => post.postId == updatedPost.postId ? updatedPost : post
                );
                setPostList(updatedPosts);
            })
            .catch(catchHttpError);
    };

    const removeComment = function (commentId, fatherPost) {
        const userToken = localStorage.getItem('userToken');
        fetch(baseUrl + '/users/' + fatherPost.authorId + '/posts/' + fatherPost.postId + '/comments/' + editComment.commentId, {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${userToken}`,
            },
        })
            .then(response => {
                if (!response.ok) {
                    throwHttpError(response.status);
                }
                const updatedPost = postsList.find((post) => post.postId == fatherPost.postId);
                if (updatedPost) {
                    const updatedComments = updatedPost.comments.filter(
                        (comment) => comment.commentId != commentId
                    );
                    updatedPost.comments = updatedComments;
                    const updatedPosts = postsList.map(
                        post => post.postId == updatedPost.postId ? updatedPost : post
                    );
                    setPostList(updatedPosts);
                }
            })
            .catch(catchHttpError);

    };

    const editPost = async function (editedPost) {
        return new Promise((resolve, reject) => {
        const userToken = localStorage.getItem('userToken');
        fetch(baseUrl + '/users/' + editedPost.authorId + '/posts/' + editedPost.postId, {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${userToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(editedPost),
        })
            .then(response => {
                if (response.ok) {
                    //update local posts list with the edit made to the post
                    const updatedPosts = postsList.map((post) =>
                        post.postId == editedPost.postId ? editedPost : post);
                    setPostList(updatedPosts);
                    resolve(true);
                }
                else {
                    if (response.status == 403) {
                        // http forbidden- a url in this post was blocked
                        alert('The post was not submitted because it contained a blocked url');
                        resolve(false);
                    }
                    reject(false);
                    throwHttpError(response.status);
                }
            })
            .catch(catchHttpError);
        });
    };

    const throwHttpError = function (status, failCallback) {
        /*if (status === 401) {
            throw new Error('UNAUTHORIZED ATTEMPT')
        }
        else {
            throw new Error('HTTP ERROR')
        }*/
        if (status == 'login' || status == 'register') {
            failCallback();
            return;
        }
        if (status == 403) {
            return;
        }
        navigate('/login', { state: { error: 'yes' } });
    }

    const catchHttpError = function (e) {
        if (e.message.includes('UNAUTHORIZED')) {
            //LOG OUT AND REMOVE JWT
        }
        if (e.message.includes('HTTP')) {
            //generic error msg
        }
    };

    const doesUserExist = function (usernameToCheck) {
        return false;
    };

    const loginUser = async function (loginInfo, loginFailed) {
        const response = await fetch(baseUrl + "/tokens", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userName: loginInfo.userName, userPass: loginInfo.userPass }),
        })
        if (!response.ok) {
            throwHttpError('login', loginFailed);
            return;
        }
        userToken = (await response.json()).token;
        // first part of the token is a payload with user id
        const decodedPayload = JSON.parse(atob(userToken.split('.')[1]));
        var result = userToken;
        if (result != '') {
            localStorage.setItem('userToken', userToken)
            return { userName: loginInfo.userName, userId: decodedPayload.userId };
        }
        return null;

    };

    const fetchPosts = () => {
        const userToken = localStorage.getItem('userToken');
        fetch(baseUrl + '/posts', {
            headers: {
                Authorization: `Bearer ${userToken}`,
            },
        })
            .then(response => {
                if (!response.ok) {
                    throwHttpError(response.status);
                }
                return response.json();
            })
            .then(data => {
                setPostList(data);
            })
            .catch(catchHttpError);
    };

    const fetchUsersPosts = (userId) => {
        const userToken = localStorage.getItem('userToken');
        fetch(
            baseUrl + "/users/" + userId + "/posts",
            {
                headers: {
                    Authorization: `Bearer ${userToken}`,
                },
            }
        )
            .then(response => {
                if (!response.ok) {
                    throwHttpError(response.status);
                }
                return response.json();
            })
            .then(data => {
                const posts = data;
                setPostList(posts);
            })
            .catch(catchHttpError);
    };

    const addFriend = async (userId) => {
        const userToken = localStorage.getItem('userToken');
        var response = await fetch(baseUrl + "/users/" + userId + "/friends",
            {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${userToken}`,
                }
            });
        if (!response.ok) {
        }
    }

    const getFriends = async (userId) => {
        const userToken = localStorage.getItem('userToken');
        var response = await fetch(baseUrl + "/users/" + userId + "/friends",
            {
                headers: {
                    Authorization: `Bearer ${userToken}`,
                }
            });
        if (!response.ok) {
            return false;
        }
        response = await response.json()
        return response;
    }

    const deleteAccount = async (userId) => {
        const userToken = localStorage.getItem('userToken');
        var response = await fetch(baseUrl + "/users/" + userId,
            {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${userToken}`,
                }
            });
        if (!response.ok) {
            return false;
        }
        return true;

    }

    const acceptFriend = async (userId, friendId) => {
        const userToken = localStorage.getItem('userToken');
        var response = await fetch(baseUrl + "/users/" + userId + '/friends/' + friendId,
            {
                method: 'PATCH',
                headers: {
                    Authorization: `Bearer ${userToken}`,
                }
            });
        if (!response.ok) {
            return false;
        }
        return true;

    }

    const contextValue = {
        addUser,
        editUser,
        doesUserExist,
        loginUser,
        getUser,
        addPost,
        removePost,
        editPost,
        postsList,
        addComment,
        removeComment,
        editComment,
        nightMode,
        changeNightMode,
        fetchPosts,
        fetchUsersPosts,
        addFriend,
        getFriends,
        acceptFriend,
        deleteAccount,
    };

    return (
        <DBContext.Provider value={contextValue}>{children}</DBContext.Provider>
    );
};

export default DBMethods;
