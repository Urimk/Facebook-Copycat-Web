import React, { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { ReactComponent as LogoutBtn } from '../../postactions/logout-2-svgrepo-com.svg'
import { ReactComponent as NightModeBtn } from '../../postactions/night-svgrepo-com.svg'
import defaultPfp from '../../postactions/profile-picture-svgrepo-com.svg'
import { DBContext } from "../DBMethods/DBMethods";
import './ChangeInfo.css'

const ChangeInfo = () => {

    const { nightMode, changeNightMode } = useContext(DBContext);
    const editUser = useContext(DBContext).editUser;
    const deleteAccount = useContext(DBContext).deleteAccount;
    const { state } = useLocation();
    const connectedUser = state ? state.user : null;
    const navigate = useNavigate();
    const pfpRef = useRef(null);
    const [pfpImage, setPfpImage] = useState(connectedUser.userPfp);
    const [formData, setFormData] = useState({
        userNick: connectedUser.userNick,
    });

    const toggleNightMode = () => {
        changeNightMode(!nightMode);
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64Img = reader.result;
                setPfpImage(base64Img);
            }
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const editedUser = { ...connectedUser, userNick: formData.userNick, userPfp: pfpImage };
        editUser(editedUser).then(() => {
            navigate('/feed', { state: { user: connectedUser } });
            setFormData({
                userNick: '',
                userPfp: '',
            });
        })

    };


    if (connectedUser != null) {

        return (<div className="feed" style={{ background: nightMode ? '#0060df' : '' }}>
            <div className="logo" style={{ color: nightMode ? '#000' : '', cursor: 'pointer' }} onClick={() => { navigate("/feed", { state: { user: connectedUser } }) }}>Facebook</div>
            <div className="userHeader">
                <img ref={pfpRef} className="pfp-image" src={connectedUser.userPfp != '' ? connectedUser.userPfp : defaultPfp} />
            </div>
            <div className="topRightButtons">
                <LogoutBtn className="logoutBtn" onClick={() => navigate("/login")} />
                <NightModeBtn className="nightModeBtn" onClick={toggleNightMode} />
            </div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="userNick"
                    id="usernick"
                    className={`box ${nightMode ? 'nightMode' : ''}`}
                    placeholder='usernick'
                    value={formData.userNick}
                    onChange={handleChange}
                    style={{ background: nightMode ? '#0875af' : '', color: nightMode ? '#FFF' : '' }}
                />
                <div className="edit_user_preview">
                    <label id="upload_edit_pic">
                        Profile Picture:
                        <input id="upload_button" type="file" accept="image/*" onChange={handleImageUpload} />
                        <label htmlFor="upload_button" id="inner_upload_button">
                            Select File
                        </label>
                    </label>

                    
                    {pfpImage && (
                        <div>
                            <img id="pfp_edit_preview" src={pfpImage} />
                        </div>)}

                </div>
                <button onClick={() => deleteAccount(connectedUser.userId)}>
                        Delete Account
                    </button>
                <button type="submit" id="register_button">
                    Save changes
                </button>
            </form>
        </div>)
    }
    else {
        return <div>UNAUTHORIZED ATTEMPT!</div>
    }
};

export default ChangeInfo