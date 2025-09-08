import React from "react";
import "./Edit.css";

const Edits = () => {
    return (
        
        <div className="main-edits">
        <div className="Edit-section">
        <h3>Edit</h3>
          <input type="text" placeholder="Username" />
          <input type="text" placeholder="Contact" />
          <input type="text" placeholder="Date"/>
          <input type="text" placeholder="Montly Rent" />

          <div className="button-edit-group">
            <button className="edit-e">Edit</button>
            <button className="clear-e">Clear</button>
        </div>

        </div>
        </div>
    );
};
export default Edits;