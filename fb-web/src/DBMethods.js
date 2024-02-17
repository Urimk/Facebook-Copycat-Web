import { useState, createContext } from 'react';
import posts from './db'

export const DBContext = createContext();
export const DBMethods = ({ children }) => {
    const [postsList, setPostList] = useState(posts)
    const [postId, setPostId] = useState(20)
    const [users, setUsers] = useState([])
    const [nightMode, changeNightMode] = useState(false)


    //db methods
    const addUser = function (user) {
        setUsers([...users, user])
        console.log("add user: ", user, " users: ", users)
    }

    const addPost = function (post) {
        post.postId = postId;
        setPostId(postId + 1);
        setPostList([...postsList, post])
    }

    const removePost = function (postIdToRemove) {
        const updatedPosts = postsList.filter(post => post.postId != postIdToRemove)
        setPostList(updatedPosts);
    }

    const addComment = function (comment, postIdToChange) {
        const updatedPost = postsList.find(post => post.postId == postIdToChange);
        if (updatedPost) {
            // add 1 to highest comment id and give the new id to the new comment
            var max = 0;
            updatedPost.comments.forEach(comment => {
                max = max >= comment.commentId ? max : comment.commentId

            });
            comment.commentId = max + 1
            const updatedComments = updatedPost.comments
            updatedComments.push(comment)
            updatedPost.comments = updatedComments;
            editPost(updatedPost)
        }

    }

    const editComment = function (editedComment, postIdToChange) {
        var updatedPost = postsList.find(post => post.postId == postIdToChange);
        const updatedComments = updatedPost.comments.map(
            comment => comment.commentId == editedComment.commentId ? editedComment : comment
        );
        updatedPost.comments = updatedComments
        editPost(updatedPost)
    }

    const removeComment = function (commentId, postIdToChange) {
        const updatedPost = postsList.find(post => post.postId == postIdToChange);
        if (updatedPost) {
            const updatedComments = updatedPost.comments.filter(comment => comment.commentId != commentId)
            updatedPost.comments = updatedComments;
            editPost(updatedPost)
        }
    }

    const editPost = function (editedPost) {
        const updatedPosts = postsList.map(
            post => post.postId == editedPost.postId ? editedPost : post
        );
        setPostList(updatedPosts);
    }

    const doesUserExist = function (usernameToCheck) {
        return users.some((user) => user.username === usernameToCheck);
    }

    const getUsersNum = function () {
        return users.length;
    }

    const loginUser = function (loginInfo) {
        var result = null;
        users.forEach(user => {
            if ((user.userName == loginInfo.userName) && (user.userPass == loginInfo.userPass)) {
                result = user;
            }
        });
        console.log(users)
        return result;
    }
    const contextValue = {
        addUser, doesUserExist, getUsersNum, loginUser,
        addPost, removePost, editPost, postsList,
        addComment, removeComment, editComment,
        nightMode, changeNightMode

    }

    return (<DBContext.Provider value={contextValue}>{children}</DBContext.Provider>)
}

export default DBMethods;