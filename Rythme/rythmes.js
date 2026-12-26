window.rhythmQuestionSets = {
	"reconnaitre-figures": [
		{ prompt: "Comment s'appelle cette figure ?", visual: "𝅝", choices: ["Une ronde", "Une blanche", "Une noire"], answer: 0, explanation: "La ronde vaut quatre pulsations." },
		{ prompt: "Comment s'appelle cette figure ?", visual: "𝅗𝅥", choices: ["Une blanche", "Une noire", "Une croche"], answer: 0, explanation: "La blanche vaut deux pulsations." },
		{ prompt: "Comment s'appelle cette figure ?", visual: "♩", choices: ["Une croche", "Une noire", "Une blanche"], answer: 1, explanation: "La noire vaut une pulsation." },
		{ prompt: "Comment s'appelle cette figure ?", visual: "♪", choices: ["Une blanche", "Une croche", "Une noire"], answer: 1, explanation: "La croche vaut une demi-pulsation." },
		{ prompt: "Combien de noires valent une ronde ?", visual: "𝅝", choices: ["Deux", "Trois", "Quatre"], answer: 2, explanation: "Une ronde vaut quatre noires." },
		{ prompt: "Combien de croches valent une blanche ?", visual: "𝅗𝅥", choices: ["Deux", "Quatre", "Huit"], answer: 1, explanation: "Une blanche vaut quatre croches." },
		{ prompt: "Quelle figure vaut deux pulsations ?", choices: ["Une croche", "Une blanche", "Une noire"], answer: 1, explanation: "La blanche vaut deux pulsations." },
		{ prompt: "Quelle figure vaut une demi-pulsation ?", choices: ["Une croche", "Une noire", "Une blanche"], answer: 0, explanation: "La croche vaut la moitié d'une noire." },
		{ prompt: "Combien de doubles croches valent une noire ?", visual: "♩", choices: ["Deux", "Trois", "Quatre"], answer: 2, explanation: "Une noire vaut quatre doubles croches." },
		{ prompt: "Laquelle de ces figures est la plus longue ?", choices: ["La croche", "La blanche", "La ronde"], answer: 2, explanation: "La ronde vaut quatre pulsations, plus que la blanche ou la croche." }
	],
	"figures-silences": [
		{ prompt: "Quel silence a la même durée qu'une ronde ?", visual: "𝅝", choices: ["Pause", "Demi-pause", "Soupir"], answer: 0, explanation: "La pause est le silence de la ronde et vaut quatre pulsations." },
		{ prompt: "Quel silence a la même durée qu'une blanche ?", visual: "𝅗𝅥", choices: ["Pause", "Demi-pause", "Soupir"], answer: 1, explanation: "La demi-pause est le silence de la blanche et vaut deux pulsations." },
		{ prompt: "Quel silence a la même durée qu'une noire ?", visual: "♩", choices: ["Demi-pause", "Soupir", "Demi-soupir"], answer: 1, explanation: "Le soupir est le silence de la noire et vaut une pulsation." },
		{ prompt: "Quel silence a la même durée qu'une croche ?", visual: "♪", choices: ["Soupir", "Demi-soupir", "Quart de soupir"], answer: 1, explanation: "La demi-soupir est le silence de la croche et vaut une demi-pulsation." },
		{ prompt: "Combien de noires valent une ronde ?", visual: "𝅝", choices: ["Deux", "Trois", "Quatre"], answer: 2, explanation: "La ronde vaut quatre noires, soit quatre pulsations." },
		{ prompt: "Combien de noires valent une blanche ?", visual: "𝅗𝅥", choices: ["Une", "Deux", "Quatre"], answer: 1, explanation: "La blanche vaut deux noires." },
		{ prompt: "Quelle figure et quel silence valent une pulsation ?", choices: ["Noire et soupir", "Blanche et demi-pause", "Croche et demi-soupir"], answer: 0, explanation: "La noire et le soupir valent chacun une pulsation." },
		{ prompt: "Quel silence vaut deux pulsations ?", choices: ["La pause", "La demi-pause", "Le soupir"], answer: 1, explanation: "La demi-pause vaut deux pulsations, comme une blanche." }
	],
	"lire-rythme": [
		{ prompt: "Comment lire ce motif ?", visual: "♩ ♪♪ ♩", choices: ["Noire, deux croches, noire", "Deux croches, noire, blanche", "Blanche, deux noires"], answer: 0, explanation: "Le motif commence par une noire, continue avec deux croches, puis se termine par une noire." },
		{ prompt: "Quelle lecture correspond au motif ?", visual: "♪♪ ♩ ♪♪", choices: ["Deux croches, noire, deux croches", "Noire, deux croches, noire", "Blanche, croche"], answer: 0, explanation: "Les paires de croches encadrent une noire." },
		{ prompt: "Combien de pulsations contient ce motif ?", visual: "♩ ♩ ♩ ♩", choices: ["Deux", "Trois", "Quatre"], answer: 2, explanation: "Quatre noires valent quatre pulsations." },
		{ prompt: "Quelle lecture correspond au motif ?", visual: "𝅗𝅥 ♩", choices: ["Une blanche puis une noire", "Deux noires puis une croche", "Une ronde"], answer: 0, explanation: "La blanche vaut deux pulsations, puis la noire en ajoute une." },
		{ prompt: "Combien de pulsations contient ce motif ?", visual: "𝅝 ♩", choices: ["Quatre", "Cinq", "Six"], answer: 1, explanation: "La ronde vaut quatre pulsations et la noire en ajoute une." },
		{ prompt: "Comment lire ce motif ?", visual: "♪♪ ♪♪ ♩", choices: ["Quatre croches puis une noire", "Deux noires puis une croche", "Une blanche puis une noire"], answer: 0, explanation: "Les deux paires de croches sont suivies d'une noire." },
		{ prompt: "Quelle figure dure un demi-temps ?", visual: "♪♪", choices: ["La blanche", "La noire", "La croche"], answer: 2, explanation: "Deux croches partagent le temps d'une noire." },
		{ prompt: "Quelle lecture correspond au motif ?", visual: "♩ 𝅗𝅥", choices: ["Une noire puis une blanche", "Une blanche puis une noire", "Trois croches"], answer: 0, explanation: "Le motif commence par une noire et se poursuit avec une blanche." },
		{ prompt: "Combien de pulsations contient ce motif ?", visual: "𝅗𝅥 𝅗𝅥", choices: ["Deux", "Trois", "Quatre"], answer: 2, explanation: "Chaque blanche vaut deux pulsations ; ensemble elles en valent quatre." },
		{ prompt: "Comment lire ce motif ?", visual: "♪♪ ♩ ♩", choices: ["Deux croches, deux noires", "Deux noires, deux croches", "Une blanche et deux croches"], answer: 0, explanation: "Les deux croches précèdent les deux noires." },
		{ prompt: "Quelle lecture correspond au motif ?", visual: "♩ ♪♪ ♪♪", choices: ["Une noire puis quatre croches", "Quatre croches puis une noire", "Une blanche puis deux noires"], answer: 0, explanation: "Une noire est suivie de deux paires de croches." },
		{ prompt: "Combien de pulsations contient ce motif ?", visual: "♪♪ ♪♪", choices: ["Une", "Deux", "Quatre"], answer: 1, explanation: "Chaque paire de croches vaut une pulsation." },
		{ prompt: "Comment lire ce motif ?", visual: "𝅝", choices: ["Une ronde", "Deux blanches", "Quatre croches"], answer: 0, explanation: "La ronde est une seule figure qui dure quatre pulsations." },
		{ prompt: "Quelle lecture correspond au motif ?", visual: "♩ ♩ 𝅗𝅥", choices: ["Deux noires puis une blanche", "Une blanche puis deux noires", "Une ronde"], answer: 0, explanation: "Deux noires sont suivies d'une blanche." },
		{ prompt: "Combien de pulsations contient ce motif ?", visual: "♩ ♪♪ 𝅗𝅥", choices: ["Trois", "Quatre", "Cinq"], answer: 1, explanation: "Une noire (1), deux croches (1) et une blanche (2) font quatre pulsations." }
	],
	"reproduire-rythme": [
		{ type: "rhythm-copy", prompt: "Écoutez puis reproduisez le motif.", pattern: [0, 0.5, 1.5, 2.5], explanation: "Deux frappes rapprochées, puis deux frappes espacées d'une pulsation." },
		{ type: "rhythm-copy", prompt: "Écoutez puis reproduisez le motif.", pattern: [0, 1, 1.5, 2.5], explanation: "Une frappe espacée, deux frappes rapprochées, puis une frappe espacée." },
		{ type: "rhythm-copy", prompt: "Écoutez puis reproduisez le motif.", pattern: [0, 1, 2], explanation: "Les frappes suivent une pulsation régulière." },
		{ type: "rhythm-copy", prompt: "Écoutez puis reproduisez le motif.", pattern: [0, 0.5, 1, 2], explanation: "Trois frappes rapprochées sont suivies d'une frappe espacée." },
		{ type: "rhythm-copy", prompt: "Écoutez puis reproduisez le motif.", pattern: [0, 1.5, 2], explanation: "Le motif commence par un silence plus long, puis deux frappes rapprochées." },
		{ type: "rhythm-copy", prompt: "Écoutez puis reproduisez le motif.", pattern: [0, 1, 2, 3], explanation: "Quatre frappes régulières marquent quatre pulsations." }
	],
	"dictee-rythmique": [
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 1], notation: "♩ ♩", choiceNotation: ["♩ ♩", "♪♪ ♩", "𝅗𝅥"], choices: ["Deux noires", "Deux croches puis une noire", "Une blanche"], answer: 0, explanation: "Deux frappes espacées régulièrement correspondent à deux noires." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 0.5, 1.5], notation: "♪ ♪ ♩", choiceNotation: ["♩ ♩ ♩", "♪ ♪ ♩", "𝅗𝅥 ♩"], choices: ["Trois noires", "Deux croches puis une noire", "Une blanche puis une noire"], answer: 1, explanation: "Deux croches sont suivies d'une noire." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 1.5], notation: "𝅗𝅥", choiceNotation: ["♪ ♪ ♩", "♩ ♩", "𝅗𝅥"], choices: ["Deux croches puis une noire", "Deux noires", "Une blanche"], answer: 2, explanation: "La tenue longue correspond ici à une blanche." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 0.5, 1, 1.5], notation: "♪ ♪ ♪ ♪", choiceNotation: ["♪ ♪ ♪ ♪", "♩ ♩", "𝅗𝅥"], choices: ["Quatre croches", "Deux noires", "Une blanche"], answer: 0, explanation: "Les quatre frappes sont rapprochées et régulières : quatre croches." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 1, 2, 3], notation: "♩ ♩ ♩ ♩", choiceNotation: ["♩ ♩ ♩ ♩", "𝅗𝅥 𝅗𝅥", "𝅝"], choices: ["Quatre noires", "Deux blanches", "Une ronde"], answer: 0, explanation: "Quatre frappes espacées d'une pulsation correspondent à quatre noires." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 2], notation: "𝅗𝅥 𝅗𝅥", choiceNotation: ["♪ ♪", "𝅗𝅥 𝅗𝅥", "♩ ♩"], choices: ["Deux croches", "Deux blanches", "Deux noires"], answer: 1, explanation: "Les frappes séparées de deux pulsations correspondent à deux blanches." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 0.5, 1.5, 2], notation: "♪ ♪ 𝄾 ♪ ♩", choiceNotation: ["♪ ♪ 𝄾 ♪ ♩", "♩ ♪ ♪ ♪", "𝅗𝅥 ♩"], choices: ["Deux croches, demi-soupir, croche, noire", "Une noire puis trois croches", "Une blanche et une noire"], answer: 0, explanation: "Le motif commence par deux croches, puis un demi-soupir, une croche et une noire." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 1, 2.5], notation: "♩ 𝄽 𝅗𝅥", choiceNotation: ["♩ 𝄽 𝅗𝅥", "𝅗𝅥 ♩", "♩ ♩ ♩"], choices: ["Une noire, un soupir, une blanche", "Une blanche puis une noire", "Trois noires"], answer: 0, explanation: "Une noire est suivie d'un soupir, puis d'une blanche." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 1.5, 2], choiceNotation: ["♩. 𝄾 ♪ 𝄻", "♩. ♪ ♪ 𝄼", "𝅗𝅥 𝅗𝅥"], notation: "♩. 𝄾 ♪ 𝄻", choices: ["Une noire pointée, un demi-soupir, une croche puis un silence", "Une noire pointée, deux croches puis une demi-pause", "Deux blanches"], answer: 0, explanation: "Le motif vaut une noire pointée, un demi-soupir, une croche, puis un silence." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 0.5, 1, 2], notation: "♪ ♪ ♩ ♩", choiceNotation: ["♪ ♪ ♪ ♪", "♪ ♪ ♩ ♩", "♩ 𝅗𝅥"], choices: ["Quatre croches", "Deux croches puis deux noires", "Une noire puis une blanche"], answer: 1, explanation: "Deux croches sont suivies de deux noires." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 2, 4], notation: "𝅗𝅥 𝅗𝅥 𝅗𝅥", choiceNotation: ["♩ ♩ ♩", "𝅗𝅥 𝅗𝅥 𝅗𝅥", "𝅝 ♩"], choices: ["Trois noires", "Trois blanches", "Une ronde et une noire"], answer: 1, explanation: "Les frappes sont espacées de deux pulsations : trois blanches." },
		{ type: "rhythm-listen", prompt: "Écoutez : quelle notation correspond ?", pattern: [0, 1.5, 2.5, 3], notation: "♩ ♪ ♪ ♩", choiceNotation: ["♪ ♪ ♪ ♪ ♩", "♩ ♪ ♪ ♩", "𝅗𝅥 𝅗𝅥"], choices: ["Quatre croches puis une noire", "Une noire, deux croches, puis une noire", "Deux blanches"], answer: 1, explanation: "Le motif est une noire, deux croches, puis une noire." }
	]
};