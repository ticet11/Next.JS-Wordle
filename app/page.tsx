'use server'

import Form from "next/form";
import { checkGuess } from "./guesses";

export default async function Home() {
	const data = await fetch("https://random-word-api.vercel.app/api?words=1&length=5");
	const fetchedWord = await data.json();

  const checkGuessWithSecret = checkGuess.bind(null, fetchedWord[0]);

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
				<h1 className="text-5xl font-extrabold text-zinc-900 dark:text-white sm:text-5xl">
					Next.js Wordle
				</h1>
				<div id="secret-word">{fetchedWord[0]}</div>
				<Form action={checkGuessWithSecret}>
					<input
						type="text"
						name="guess"
						id="guess"
						maxLength={5}
						className="dark:bg-white dark:text-black"
					/>
				</Form>
				<div></div>
			</main>
		</div>
	);
}
