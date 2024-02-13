import React from "react";
import { useLocation } from "react-router-dom";

const Feed = () => {
    const { state } = useLocation();
    const username = state ? state.username : null;
    if (username) {
        return <div>{username}</div>
    }
    else {
        return <dic>UNAUTHORIZED ATTEMPT!</dic>
    }
};

export default Feed;