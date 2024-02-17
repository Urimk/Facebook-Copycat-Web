import React from 'react'
import { render, screen, fireEvent , cleanup} from '@testing-library/react';
import SubmitComment from './SubmitComment';
import DBMethods from '../DBMethods/DBMethods';
import { BrowserRouter } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Feed from '../feed/Feed';

//make the feed think it got there from login with a successful login
jest.mock('react-router-dom', () => ({
    ...jest.requireActual('react-router-dom'),
    useLocation: jest.fn()
}));

const mockState = {
    user: "rom"
}


test("night mode", () => {
    useLocation.mockReturnValue({state: mockState})
    var { container } = render(<DBMethods><BrowserRouter><Feed/></BrowserRouter></DBMethods>)
    //dark mode
    fireEvent.click(container.querySelector(".nightModeBtn"))
    var textArea = container.querySelector(".submitCommentTextarea")
    var enterBtn = container.querySelector(".submitCommentButton")
    var styles = getComputedStyle(textArea)
    // rgb(255,255,255) = #fff
    expect(styles.getPropertyValue('color')).toBe("rgb(255, 255, 255)");
    var styles = getComputedStyle(enterBtn)
    expect(styles.getPropertyValue('color')).toBe("rgb(255, 255, 255)");


    fireEvent.click(container.querySelector(".nightModeBtn"))
    //test light mode
    var textArea = container.querySelector(".submitCommentTextarea")
    var enterBtn = container.querySelector(".submitCommentButton")
    var styles = getComputedStyle(textArea)
    expect(styles.getPropertyValue('color')).toBe("")
    var styles = getComputedStyle(enterBtn)
    expect(styles.getPropertyValue('color')).toBe('')
});
