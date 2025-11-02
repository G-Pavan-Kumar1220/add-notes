import React from "react";

function Notes(props) {
  function handleDel() {
    props.onDelete(props.id);
  }

  return (
    <div className="bg-gray-800 text-white p-4 rounded shadow w-fit rounded-2xl ">
      <h1 className="text-green-400 text-lg font-bold mb-2">{props.title}</h1>
      <p className="mb-4">{props.content}</p>
      <button
        onClick={handleDel}
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded p-2"
      >
        Delete
      </button>
    </div>
  );
}

export default Notes;
