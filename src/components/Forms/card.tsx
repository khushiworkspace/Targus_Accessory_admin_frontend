import React from "react";
import "./card.css";
import { toAbsoluteUrl } from "../../_metronic/helpers";

function ProfileCard(props:any) {
	return (
		<div className="card-container1">
			<header className="header1">
				<img className="img1" src={toAbsoluteUrl('/media/avatars/300-1.jpg')}  alt={"avatar"} />
			</header>
			<h1 className="bold-text1">
				{props.name} <br/> <span className="normal-text">{props.email}</span>
			</h1>
			<h2 className="normal-text1">{props.city}</h2>
			<div className="social-container1">
				<div className="followers1">
					<h1 className="bold-text1">{props.companyname}</h1>
					<h2 className="smaller-text1">Company</h2>
				</div>
				<div className="likes1">
					<h1 className="bold-text1">{props.status}</h1>
					<h2 className="smaller-text1">Status</h2>
				</div>
				<div className="photos1">
					<h1 className="bold-text1">{props.role}</h1>
					<h2 className="smaller-text1">Role</h2>
				</div>
			</div>
		</div>
	);
}

export default ProfileCard;