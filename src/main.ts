console.log("Playlist Builder startar...");

const form = document.querySelector("#track-form") as HTMLFormElement;
const titleInput = document.querySelector("#title") as HTMLInputElement;
const durationInput = document.querySelector("#duration") as HTMLInputElement;
const list = document.querySelector("#list") as HTMLUListElement;
const totalEl = document.querySelector("#total") as HTMLSpanElement;
const genreInput = document.querySelector("#genre") as HTMLSelectElement;

type Genre = "pop" | "rock" | "other";

type Track = {
  title: string;
  duration: number;
  isFavorite: boolean;
  genre: Genre;
};

let tracks: Track[] = [];

function parseDuration(time: string): number | null {
  if (!time) return null;

  const [mintues, seconds] = time.split(":");
  const result = parseInt(mintues) * 60 + parseInt(seconds);
  return result;
}

function formatDuration(time: number) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}
console.log(parseDuration("22:2"));
console.log(formatDuration(225));

function render() {
  // Töm listan
  list.innerHTML = "";

  // Loopa igenom tracks och skapa <li>
  tracks.forEach((track, index) => {
    const li = document.createElement("li");
    const removeBtn = document.createElement("button");
    const checkBox = document.createElement("input");

    // Skapar en checkbox
    checkBox.type = "checkBox";

    li.textContent = `${track.isFavorite ? "⭐️" : ""}${
      track.title
    } (${formatDuration(track.duration)}) Genre: ${
      track.genre.charAt(0).toUpperCase() + track.genre.slice(1)
    }`;

    removeBtn.textContent = "Ta bort";
    removeBtn.style.marginLeft = "1em";

    // event listener för checkboxen
    checkBox.addEventListener("click", (e) => {
      track.isFavorite = !track.isFavorite;
      console.log(track.isFavorite);
      render();
    });

    // event listener för borttagningsknappen
    removeBtn.addEventListener("click", (e) => {
      tracks.splice(index, 1);
      render();
    });

    li.appendChild(checkBox);
    li.appendChild(removeBtn);
    list.appendChild(li);
  });

  // Räkna ut total tid och visa i #total
  let totalDuration = 0;
  for (let i = 0; i < tracks.length; i++) {
    totalDuration += tracks[i].duration;
  }
  totalEl.textContent = formatDuration(totalDuration);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // 1. Läs titel och längd
  const title = titleInput.value;
  const duration = durationInput.value;
  // 2. Använd parseDuration
  const rightDuration = parseDuration(duration);
  // 3. Skapa ett Track-objekt
  const track: Track = {
    title,
    duration: rightDuration ?? 0, // Antal sekunder, 0 om ogiltig tid
    isFavorite: false,
    genre: genreInput.value as Genre,
  };

  // 4. Lägg till i tracks-arrayen
  tracks.push(track);

  // 5. Töm formuläret
  titleInput.value = "";
  durationInput.value = "";

  // 6. Anropa render()
  render();
});
