"use server";

export async function checkGuess(secretWord: string, formData: FormData): Promise<void> {
	const guess = formData.get("guess") as string;
    const letters = ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
	let result = "";
	for (let i = 0; i < guess.length; i++) {
		if (guess[i] === secretWord[i]) {
			result += "🟩";
		} else if (secretWord.includes(guess[i])) {
			result += "🟨";
		} else {
			result += "⬜";
		}
	}
	console.log(`secretWord: ${secretWord}`);
	console.log(`guess: ${guess}`);
	console.log(`result: ${result}`);
}
