import { useState } from "react";
import "./ThemeUpdate.css"

let ThemeUpdate = () => {

    const [isDarkMode, setIsDarkMode] = useState(false)
    return (
            <div>
                <h1> UPDATE THEME</h1>
                 <button onClick={()=>setIsDarkMode(true)}>Dark</button>

                <button onClick={()=>setIsDarkMode(false)}>Light</button>

                     <div className={isDarkMode ? "dark" : "card"}>

                        <h2>this is a card </h2>
                    </div> 
            </div>

    )
}

export default ThemeUpdate;