import React from 'react'
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import PostItem from './PostItem';
import DBMethods, { DBContext } from '../DBMethods/DBMethods';
import Feed from '../feed/Feed';


//make the feed think it got there from login with a successful login
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useLocation: jest.fn()
}));

const mockState = {
    user: "rom"
}

test("remove comment from post", () => {
    useLocation.mockReturnValue({state: mockState})
    var { container } = render(<DBMethods key={"asdasd"}><BrowserRouter><Feed user={"SOMEONE"}/></BrowserRouter></DBMethods>)
    // check if second comment is in the document
    const unremovedComment = screen.queryByText('2nd comment content')
    // remove the second comment by simulating a click on removeBtn
    expect(unremovedComment).toBeInTheDocument()
    var firstPost = container.querySelector('.posts .post')
    var comments = firstPost.querySelector('.comments')
    const secondComment = comments.children[1]
    fireEvent.click(secondComment.querySelector(".removeBtn"))
    // check if second comment is not in the document
    var removedComment = screen.queryByText("2nd comment content")
    expect(removedComment).not.toBeInTheDocument()
})

cleanup();

test('submit comment on post', () => {
    useLocation.mockReturnValue({state: mockState})
    var { container } = render(<DBMethods key={"asdasd"}><BrowserRouter><Feed user={"SOMEONE"}/></BrowserRouter></DBMethods>)
    const firstPost = container.querySelector(".posts .post")
    const submitButton = firstPost.querySelector(".submitCommentButton");
    const textArea = firstPost.querySelector(".submitCommentTextarea")
    expect(screen.queryByText("Test comment")).not.toBeInTheDocument()
    fireEvent.change(textArea, { target: { value: "Test comment" } });
    fireEvent.click(submitButton)
    expect(screen.queryByText("Test comment")).toBeInTheDocument()


})