"use server";

export async function checkGuess(secretWord: string, formData: FormData): Promise<void> {
    const uppercaseSecretWord = secretWord.toUpperCase();
	const guess = (formData.get("guess") as string).toUpperCase();
	const letters: Record<string, { color: string }> = {
		A: { color: "gray" },
		B: { color: "gray" },
		C: { color: "gray" },
		D: { color: "gray" },
		E: { color: "gray" },
		F: { color: "gray" },
		G: { color: "gray" },
		H: { color: "gray" },
		I: { color: "gray" },
		J: { color: "gray" },
		K: { color: "gray" },
		L: { color: "gray" },
		M: { color: "gray" },
		N: { color: "gray" },
		O: { color: "gray" },
		P: { color: "gray" },
		Q: { color: "gray" },
		R: { color: "gray" },
		S: { color: "gray" },
		T: { color: "gray" },
		U: { color: "gray" },
		V: { color: "gray" },
		W: { color: "gray" },
		X: { color: "gray" },
		Y: { color: "gray" },
		Z: { color: "gray" },
	};
	let result = "";
	for (let i = 0; i < guess.length; i++) {
		if (guess[i] === uppercaseSecretWord[i]) {
			result += "🟩";
			letters[guess[i]].color = "green";
		} else if (uppercaseSecretWord.includes(guess[i])) {
			result += "🟨";
			letters[guess[i]].color = "yellow";
		} else {
			result += "⬜";
		}
	}
	console.log(`secretWord: ${uppercaseSecretWord}`);
	console.log(`guess: ${guess}`);
	console.log(`result: ${result}`);
    console.log("letters:", letters);
}
