// const heading=React.createElement("h1",{id: "heading"},"Hello world from React!");
// const root=ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);

/*
*  <div id="parent">
        <div id="child"> 
            <h1> Hii I am H1 Tag</h1>
            <h2> Hi i am h2 tag<h2>            
        </div>

        <div id="child2"> 
            <h1> Hii I am H1 Tag</h1>
            <h2> Hi i am h2 tag<h2>            
        </div>
*   </div>


*
*
*/

const parent=React.createElement("div",
    {id: "parent"},
    React.createElement("div",{id: "child"},
    [React.createElement("h1",{},"Hii I am H1 Tag"),
     React.createElement("h2",{},"Hi I am H2 tag")
    ])
);

console.log(parent);

const rooot= ReactDOM.createRoot(document.getElementById("root"));

rooot.render(parent);
