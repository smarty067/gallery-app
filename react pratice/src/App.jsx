import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [Details, setDetails] = useState("");
  const [Task, setTask] = useState([]);

  const deleteNote = (indexToDelete) => {
    setTask((currentTask) =>
      currentTask.filter((_, index) => index !== indexToDelete)
    );
  };

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title);
    console.log(Details);

    const copyTask = [...Task];

    copyTask.push({ title, Details });
    setTask(copyTask);

    console.log(Task);

    setTitle("");
    setDetails("");
  };

  return (
    <div className="min-h-screen lg:flex bg-black px-6 py-10 text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="mx-auto flex w-full max-w-md flex-col gap-4 rounded-xl border border-red/20 bg-black p-6"
      >

        {/*first input for heading */}

        <input
          type="text"
          placeholder="ENTER NOTES HEADING"
          className="rounded border border-white/30 bg-black px-5 py-2 text-white outline-none placeholder:text-white/60"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/*detailed input*/}
        <textarea
          placeholder="write details"
          className="min-h-32 rounded border border-white/30 bg-black px-5 py-3 text-white outline-none placeholder:text-white/60"
          value={Details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button
          type="submit"
          className="rounded active:scale-95 bg-white px-5 py-2 font-semibold text-black"
        >
          ADD NOTES
        </button>
      </form>
      <div className="lg:w-1/2 border-l-4 border-r-4 border-t-4 border-b-4 rounded-3xl p-10">
        <h1 className="text-xl font-bold">RECENT NOTES</h1>
        <div className="mt-5 flex h-full flex-wrap gap-5 overflow-auto">
          {Task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-52 w-40 rounded-xl bg-cover bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRowHB9R1s1x97nUewNlxi06KaDAyUFvjG8dA&s')] p-4 py-4 text-black"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
                  <button
                    type="button"
                    onClick={() => deleteNote(idx)}
                    className="rounded-full bg-black/70 p-2 text-white transition hover:bg-red-600"
                    aria-label={`Delete ${elem.title || "note"}`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-5"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                    </svg>
                  </button>
                </div>
                <p className="mt-2 leading-tight font-medium text-green-700">
                  {elem.Details}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
