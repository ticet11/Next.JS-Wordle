'use server'

export async function checkGuess(formData: FormData): Promise<void> {
    const guess = formData.get("guess") as string;
    console.log(formData)
    console.log(guess);
}