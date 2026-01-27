'use client';

import { useState } from "react";

export default async function Home() {
  const [word, setWord] = useState<string>("");
  const [guess, setGuess] = useState<string>("");
  // const [guesses, setGuesses] = useState<string[]>([]);

  const data = await fetch("https://random-word-api.vercel.app/api?words=1&length=5");
  const fetchedWord = await data.json();

  setWord(fetchedWord);
  
  return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
				<h1 className="text-5xl font-extrabold text-zinc-900 dark:text-white sm:text-5xl">
					Next.js Wordle
				</h1>
				<div>{word[0]}</div>
				<input
					type="text"
					name="guess"
					id="guess"
          maxLength={5}
					className="dark:bg-white dark:text-black"
				/>
        <div></div>
			</main>
		</div>
  );
}
