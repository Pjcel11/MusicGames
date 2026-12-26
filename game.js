const games = {
	"figures-silences": {
		title: "Figures & silences",
		category: "Rythme",
		level: "Facile",
		concept: "Une figure de note et son silence équivalent occupent la même durée. La noire, la blanche et la croche sont les premières valeurs à reconnaître.",
		rules: "Associez chaque figure à son silence équivalent et à son nom. En apprentissage, la correction est immédiate ; le défi comporte dix questions et la survie se joue contre la montre.",
		questions: []
	},
	"lire-rythme": {
		title: "Lire un rythme", category: "Rythme", level: "Tous niveaux",
		concept: "Une pulsation régulière sert de repère pour lire les durées. Deux croches se partagent le temps d'une noire.",
		rules: "Lisez le motif affiché, puis choisissez sa lecture parlée.",
		questions: []
	},
	"reproduire-rythme": {
		title: "Reproduire un rythme", category: "Rythme", level: "Tous niveaux",
		concept: "La pulsation aide à garder des intervalles réguliers entre les frappes. Un motif peut contenir des sons rapprochés ou espacés.",
		rules: "Écoutez le motif puis lancez l'enregistrement. Reproduisez-le avec la barre d'espace ou en touchant le bouton de frappe.",
		questions: []
	},
	"reconnaitre-figures": {
		title: "Reconnaître les figures", category: "Rythme", level: "Facile",
		concept: "La noire vaut un temps, la blanche deux temps et la croche un demi-temps dans les exercices de base.",
		rules: "Observez la figure et choisissez son nom.",
		questions: []
	},
	"dictee-rythmique": {
		title: "Dictée rythmique", category: "Rythme", level: "Tous niveaux",
		concept: "La dictée rythmique entraîne à traduire les durées entendues en figures et en silences.",
		rules: "Lancez l'écoute, puis sélectionnez la notation qui correspond au motif. Vous pouvez réécouter avant de répondre.",
		questions: []
	},
	"nom-note": {
		title: "Retrouver une note sur la portée", category: "Notes et clavier", level: "Facile",
		concept: "En clé de sol, les cinq lignes de bas en haut sont mi, sol, si, ré et fa ; les interlignes sont fa, la, do et mi.",
		rules: "Observez la note sur la portée à cinq lignes, puis choisissez son nom français.",
		questions: [
			{ prompt: "Quel est le nom de cette note ?", staffStep: 0, choices: ["Mi", "Sol", "Si"], answer: 0, explanation: "La note est le mi, sur la première ligne." },
			{ prompt: "Quel est le nom de cette note ?", staffStep: 2, choices: ["La", "Sol", "Si"], answer: 1, explanation: "Le sol se place sur la deuxième ligne." },
			{ prompt: "Quel est le nom de cette note ?", staffStep: 3, choices: ["Sol", "La", "Si"], answer: 1, explanation: "Le la se place dans le deuxième interligne." },
			{ prompt: "Quel est le nom de cette note ?", staffStep: 4, choices: ["La", "Si", "Do"], answer: 1, explanation: "Le si se place sur la ligne centrale." },
			{ prompt: "Quel est le nom de cette note ?", staffStep: 5, choices: ["Si", "Do", "Ré"], answer: 1, explanation: "Le do se place dans le troisième interligne." },
			{ prompt: "Quel est le nom de cette note ?", staffStep: 6, choices: ["Do", "Ré", "Mi"], answer: 1, explanation: "Le ré se place sur la quatrième ligne." },
			{ prompt: "Quel est le nom de cette note ?", staffStep: 8, choices: ["Ré", "Mi", "Fa"], answer: 2, explanation: "Le fa se place sur la cinquième ligne." }
		]
	},
	"notation-americaine": {
		title: "Retrouver une note en notation américaine", category: "Notes et clavier", level: "Facile",
		concept: "Les lettres américaines A, B, C, D, E, F et G correspondent à la, si, do, ré, mi, fa et sol.",
		rules: "Lisez la lettre affichée et sélectionnez son nom français parmi trois réponses.",
		questions: [
			{ prompt: "À quelle note française correspond A ?", visual: "A", choices: ["La", "Do", "Sol"], answer: 0, explanation: "A correspond à la." },
			{ prompt: "À quelle note française correspond B ?", visual: "B", choices: ["La", "Si", "Do"], answer: 1, explanation: "B correspond à si." },
			{ prompt: "À quelle note française correspond C ?", visual: "C", choices: ["Si", "Do", "Ré"], answer: 1, explanation: "C correspond à do." },
			{ prompt: "À quelle note française correspond D ?", visual: "D", choices: ["Do", "Ré", "Mi"], answer: 1, explanation: "D correspond à ré." },
			{ prompt: "À quelle note française correspond E ?", visual: "E", choices: ["Ré", "Mi", "Fa"], answer: 1, explanation: "E correspond à mi." },
			{ prompt: "À quelle note française correspond F ?", visual: "F", choices: ["Mi", "Fa", "Sol"], answer: 1, explanation: "F correspond à fa." },
			{ prompt: "À quelle note française correspond G ?", visual: "G", choices: ["Fa", "Sol", "La"], answer: 1, explanation: "G correspond à sol." }
		]
	},
	"ecrire-note": {
		title: "Écrire une note", category: "Notes et clavier", level: "Facile à difficile",
		concept: "La clé fixe le nom des lignes et interlignes de la portée. En clé de sol, les lignes du bas vers le haut sont mi, sol, si, ré, fa.",
		rules: "Glissez la note demandée sur la portée à cinq lignes, ou cliquez sur sa position. Les questions commencent en clé de sol.",
		questions: [
			{ type: "staff-write", prompt: "Placez le sol sur la portée en clé de sol.", note: "Sol", targetStep: 2, explanation: "Le sol se place sur la deuxième ligne en partant du bas." },
			{ type: "staff-write", prompt: "Placez le si sur la portée en clé de sol.", note: "Si", targetStep: 4, explanation: "Le si se place sur la ligne centrale, la troisième ligne." },
			{ type: "staff-write", prompt: "Placez le mi sur la portée en clé de sol.", note: "Mi", targetStep: 0, explanation: "Le mi se place sur la première ligne." },
			{ type: "staff-write", prompt: "Placez le fa aigu sur la portée en clé de sol.", note: "Fa", targetStep: 8, explanation: "Le fa aigu se place sur la cinquième ligne." },
			{ type: "staff-write", prompt: "Placez le do central sur la portée en clé de sol.", note: "Do", targetStep: -1, explanation: "Le do central se place sur la ligne supplémentaire sous la portée." }
		]
	},
	"note-clavier": {
		title: "Retrouver une note au clavier", category: "Notes et clavier", level: "Moyen",
		concept: "Les touches blanches du clavier suivent l'ordre do, ré, mi, fa, sol, la, si. Les touches noires correspondent aux dièses ou aux bémols.",
		rules: "Repérez la touche demandée sur deux octaves. En apprentissage, les touches sont nommées ; en défi et en survie, elles ne portent plus de nom.",
		questions: [
			{ type: "keyboard", prompt: "Trouvez la touche Fa4.", targetIndex: 5, explanation: "Fa4 est la touche blanche juste après Mi4." },
			{ type: "keyboard", prompt: "Trouvez la touche Do5.", targetIndex: 12, explanation: "Do5 commence la deuxième octave." },
			{ type: "keyboard", prompt: "Trouvez la touche La5.", targetIndex: 21, explanation: "La5 est une touche blanche de la deuxième octave." },
			{ type: "keyboard", prompt: "Trouvez la touche Ré dièse4.", targetIndex: 3, explanation: "Ré dièse est la touche noire entre Ré4 et Mi4." },
			{ type: "keyboard", prompt: "Trouvez la touche Si5.", targetIndex: 23, explanation: "Si5 précède Do6." }
		]
	},
	"ordre-alterations": {
		title: "Ordre des dièses et des bémols", category: "Tonalités et armures", level: "Facile à moyen",
		concept: "L'ordre des dièses est fa, do, sol, ré, la, mi, si. L'ordre des bémols se lit à l'envers : si, mi, la, ré, sol, do, fa.",
		rules: "Choisissez l'altération suivante dans l'ordre. L'apprentissage explique les erreurs ; la survie se joue avec un chronomètre.",
		questions: [
			{ type: "cycle-order", prompt: "Placez le dièse suivant fa dans l'ordre.", sequence: ["Fa", "Do", "Sol", "Ré", "La", "Mi", "Si"], startIndex: 0, targetIndex: 1, explanation: "L'ordre des dièses commence fa, do, sol, ré, la, mi, si." },
			{ type: "cycle-order", prompt: "Placez le dièse suivant sol dans l'ordre.", sequence: ["Fa", "Do", "Sol", "Ré", "La", "Mi", "Si"], startIndex: 2, targetIndex: 3, explanation: "Après sol vient ré dans l'ordre des dièses." },
			{ type: "cycle-order", prompt: "Placez le bémol suivant si dans l'ordre.", sequence: ["Si", "Mi", "La", "Ré", "Sol", "Do", "Fa"], startIndex: 0, targetIndex: 1, explanation: "L'ordre des bémols commence si, mi, la, ré, sol, do, fa." },
			{ type: "cycle-order", prompt: "Placez le dernier dièse de l'ordre.", sequence: ["Fa", "Do", "Sol", "Ré", "La", "Mi", "Si"], startIndex: 5, targetIndex: 6, explanation: "L'ordre des dièses se termine par si." }
		]
	},
	"gamme-armure": {
		title: "Reconnaître une gamme à son armure", category: "Tonalités et armures", level: "Facile à moyen",
		concept: "L'armure indique les altérations habituelles de la tonalité. Une tonalité majeure et sa relative mineure partagent la même armure.",
		rules: "Associez l'armure à la tonalité, ou dans l'exercice inversé associez la tonalité à son armure.",
		questions: [
			{ prompt: "Quelle tonalité majeure n'a ni dièse ni bémol à l'armure ?", visual: "♮ 0 altération", choices: ["Do majeur", "Sol majeur", "Fa majeur", "Ré majeur"], answer: 0, explanation: "Do majeur n'a aucune altération à l'armure." },
			{ prompt: "Quelle tonalité majeure possède un dièse à l'armure ?", visual: "♯ 1 altération", choices: ["Fa majeur", "Sol majeur", "Ré majeur", "Do majeur"], answer: 1, explanation: "Sol majeur a un dièse : fa dièse." },
			{ prompt: "Quelle est la relative mineure de do majeur ?", choices: ["Mi mineur", "La mineur", "Ré mineur", "Sol mineur"], answer: 1, explanation: "La mineur est la relative de do majeur ; les deux tonalités partagent leur armure." },
			{ prompt: "Quelle tonalité majeure a deux bémols à l'armure ?", visual: "♭♭", choices: ["Si bémol majeur", "Mi bémol majeur", "Fa majeur", "La bémol majeur"], answer: 0, explanation: "Si bémol majeur a deux bémols : si et mi." },
			{ prompt: "Quelle armure correspond à sol majeur ?", choices: ["Aucune altération", "Un dièse : fa", "Deux dièses : fa et do", "Un bémol : si"], answer: 1, explanation: "Sol majeur possède un dièse à l'armure : fa dièse." }
		]
	},
	"ecrire-intervalle": {
		title: "Écrire l'écart entre deux notes", category: "Intervalles", level: "Facile à moyen",
		concept: "Le nom d'un intervalle compte les notes de départ à l'arrivée, inclusivement : do à mi forme une tierce.",
		rules: "Observez les deux notes sur la portée, leur nom et leur direction. Choisissez l'intervalle ascendant ou descendant correspondant.",
		questions: [
			{ prompt: "Quel intervalle va de Do vers Ré ?", staffSteps: [0, 1], noteLabels: ["Do", "Ré"], choices: ["Seconde ascendante", "Tierce ascendante", "Seconde descendante"], answer: 0, explanation: "Do vers Ré est une seconde ascendante." },
			{ prompt: "Quel intervalle va de Ré vers Do ?", staffSteps: [1, 0], noteLabels: ["Ré", "Do"], choices: ["Seconde ascendante", "Tierce descendante", "Seconde descendante"], answer: 2, explanation: "Ré vers Do est une seconde descendante." },
			{ prompt: "Quel intervalle va de Do vers Mi ?", staffSteps: [0, 2], noteLabels: ["Do", "Mi"], choices: ["Seconde ascendante", "Tierce ascendante", "Tierce descendante"], answer: 1, explanation: "Do vers Mi est une tierce ascendante." },
			{ prompt: "Quel intervalle va de Mi vers Do ?", staffSteps: [2, 0], noteLabels: ["Mi", "Do"], choices: ["Tierce ascendante", "Tierce descendante", "Quarte descendante"], answer: 1, explanation: "Mi vers Do est une tierce descendante." },
			{ prompt: "Quel intervalle va de Do vers Sol ?", staffSteps: [0, 4], noteLabels: ["Do", "Sol"], choices: ["Quarte ascendante", "Quinte ascendante", "Quinte descendante"], answer: 1, explanation: "Do vers Sol est une quinte ascendante." },
			{ prompt: "Quel intervalle va de Sol vers Do ?", staffSteps: [4, 0], noteLabels: ["Sol", "Do"], choices: ["Quinte ascendante", "Quarte descendante", "Quinte descendante"], answer: 2, explanation: "Sol vers Do est une quinte descendante." }
		]
	},
	"dictee-melodique": {
		title: "Dictée mélodique", category: "Écoute", level: "Facile à moyen",
		concept: "Une note de référence ou une gamme familière aide à reconnaître les hauteurs à l'oreille.",
		rules: "En apprentissage, la note de référence peut être réécoutée avant chaque question. En défi et en survie, elle n'est proposée qu'au départ. Écoutez chaque note tenue, puis identifiez-la.",
		questions: [
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [0], choices: ["Do", "Ré", "Mi", "Sol"], answer: 0, explanation: "La note entendue est do." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [2], choices: ["Do", "Ré", "Fa", "La"], answer: 1, explanation: "La note entendue est ré." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [4], choices: ["Do", "Mi", "Sol", "Si"], answer: 1, explanation: "La note entendue est mi." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [7], choices: ["Ré", "Mi", "Sol", "La"], answer: 2, explanation: "La note entendue est sol." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [9], choices: ["Do", "Fa", "Sol", "La"], answer: 3, explanation: "La note entendue est la." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [5], choices: ["Do", "Fa", "Sol", "La"], answer: 1, explanation: "La note entendue est fa." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [11], choices: ["La", "Si", "Do", "Ré"], answer: 1, explanation: "La note entendue est si." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [12], choices: ["La", "Do", "Ré", "Mi"], answer: 1, explanation: "La note entendue est le do de l'octave supérieure." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [14], choices: ["Do", "Ré", "Mi", "Fa"], answer: 1, explanation: "La note entendue est le ré de l'octave supérieure." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [16], choices: ["Do", "Ré", "Mi", "Sol"], answer: 2, explanation: "La note entendue est le mi de l'octave supérieure." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [17], choices: ["Do", "Fa", "Sol", "La"], answer: 1, explanation: "La note entendue est le fa de l'octave supérieure." },
			{ type: "melody", prompt: "Écoutez la note, puis choisissez son nom.", audio: [19], choices: ["Mi", "Fa", "Sol", "La"], answer: 2, explanation: "La note entendue est le sol de l'octave supérieure." }
		]
	},
	"intervalles-oreille": {
		title: "Reconnaître des intervalles à l'oreille", category: "Écoute", level: "Difficile",
		concept: "Un intervalle décrit l'écart entre deux hauteurs. On peut le reconnaître en écoutant les notes l'une après l'autre.",
		rules: "Écoutez les deux notes jouées successivement et choisissez la distance ainsi que le sens de déplacement : montant ou descendant.",
		questions: [
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 1], choices: ["Seconde mineure ascendante", "Seconde majeure ascendante", "Tierce mineure ascendante"], answer: 0, explanation: "Do vers do dièse forme une seconde mineure ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 2], choices: ["Seconde mineure ascendante", "Seconde majeure ascendante", "Tierce mineure ascendante"], answer: 1, explanation: "Do vers ré forme une seconde majeure ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 3], choices: ["Seconde majeure ascendante", "Tierce mineure ascendante", "Tierce majeure ascendante"], answer: 1, explanation: "Do vers mi bémol forme une tierce mineure ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 4], choices: ["Tierce mineure ascendante", "Tierce majeure ascendante", "Quarte juste ascendante"], answer: 1, explanation: "Do vers mi forme une tierce majeure ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 5], choices: ["Tierce majeure ascendante", "Quarte juste ascendante", "Quinte juste ascendante"], answer: 1, explanation: "Do vers fa forme une quarte juste ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 6], choices: ["Quarte juste ascendante", "Quinte diminuée ascendante", "Quinte juste ascendante"], answer: 1, explanation: "Do vers fa dièse forme une quinte diminuée ascendante, aussi appelée triton." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 7], choices: ["Quarte juste ascendante", "Quinte juste ascendante", "Sixte mineure ascendante"], answer: 1, explanation: "Do vers sol forme une quinte juste ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 8], choices: ["Quinte juste ascendante", "Sixte mineure ascendante", "Sixte majeure ascendante"], answer: 1, explanation: "Do vers la bémol forme une sixte mineure ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 9], choices: ["Sixte mineure ascendante", "Sixte majeure ascendante", "Septième mineure ascendante"], answer: 1, explanation: "Do vers la forme une sixte majeure ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 10], choices: ["Sixte majeure ascendante", "Septième mineure ascendante", "Septième majeure ascendante"], answer: 1, explanation: "Do vers si bémol forme une septième mineure ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [0, 12], choices: ["Septième mineure ascendante", "Septième majeure ascendante", "Octave juste ascendante"], answer: 2, explanation: "Do vers le do suivant forme une octave juste ascendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [2, 0], choices: ["Seconde majeure ascendante", "Seconde majeure descendante", "Tierce majeure descendante"], answer: 1, explanation: "Ré vers do forme une seconde majeure descendante." },
			{ type: "melody", prompt: "Écoutez les deux notes. Quel intervalle entendez-vous ?", audio: [4, 0], choices: ["Tierce majeure ascendante", "Tierce majeure descendante", "Quarte juste descendante"], answer: 1, explanation: "Mi vers do forme une tierce majeure descendante." }
		]
	}
};

const page = document.body;
const game = games[page.dataset.game];
const panel = document.querySelector("#game-panel");
const modeButtons = [...document.querySelectorAll(".mode-button")];
let mode = "theorie";
let questionIndex = 0;
let score = 0;
let answered = false;
let timerId;
let secondsLeft = 60;
let currentQuestion;
let questionDeck = [];
let countInId;
let lastQuestionIndex = -1;

if (!game) {
	document.querySelector("#game-title").textContent = "Jeu introuvable";
	panel.textContent = "Cette page n'est pas encore reliée à un jeu.";
} else {
	document.title = `${game.title} — Son & Sens`;
	document.querySelector("#game-title").textContent = game.title;
	document.querySelector("#game-subtitle").textContent = `${game.category} · ${game.level}`;
	showTheory();
}

function setMode(nextMode) {
	mode = nextMode;
	clearInterval(timerId);
	clearInterval(countInId);
	page.onkeydown = null;
	for (const button of modeButtons) button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
	if (mode === "theorie") showTheory();
	else startGame();
}

function showTheory() {
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">Théorie</span></div><div class="lesson"><h2>La notion</h2><p>${game.concept}</p><h2>La règle</h2><p>${game.rules}</p><button class="action-button" type="button" data-action="learn">Commencer en apprentissage</button></div>`;
	const referenceTable = ["figures-silences", "reconnaitre-figures"].includes(page.dataset.game)
		? `<div class="rhythm-reference"><table><thead><tr><th>Figure</th><th>Durée</th><th>Silence équivalent</th></tr></thead><tbody><tr><td>𝅝 Ronde</td><td>4 temps</td><td>𝄻 Pause</td></tr><tr><td>𝅗𝅥 Blanche</td><td>2 temps</td><td>𝄼 Demi-pause</td></tr><tr><td>♩ Noire</td><td>1 temps</td><td>𝄽 Soupir</td></tr><tr><td>♪ Croche</td><td>1/2 temps</td><td>𝄾 Demi-soupir</td></tr><tr><td>𝅘𝅥𝅯 Double croche</td><td>1/4 temps</td><td>𝄿 Quart de soupir</td></tr></tbody></table></div>`
		: "";
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">Théorie</span></div><div class="lesson"><h2>La notion</h2><p>${game.concept}</p><h2>La règle</h2><p>${game.rules}</p>${referenceTable}<button class="action-button" type="button" data-action="learn">Commencer en apprentissage</button></div>`;
	panel.querySelector('[data-action="learn"]').addEventListener("click", () => setMode("apprentissage"));
}

function startGame() {
	clearInterval(timerId);
	clearInterval(countInId);
	questionIndex = 0;
	score = 0;
	secondsLeft = 60;
	lastQuestionIndex = -1;
	questionDeck = shuffle(getQuestionSet().map((_, index) => index));
	if (mode === "survie") {
		timerId = setInterval(() => {
			secondsLeft--;
			const timer = panel.querySelector("#timer");
			if (timer) timer.textContent = `${secondsLeft} s`;
			if (secondsLeft <= 0) finishGame("Le temps est écoulé.");
		}, 1000);
	}
	showQuestion();
}

function getQuestionSet() {
	return window.rhythmQuestionSets?.[page.dataset.game] || game.questions;
}

function shuffle(items) {
	for (let index = items.length - 1; index > 0; index--) {
		const swapIndex = Math.floor(Math.random() * (index + 1));
		[items[index], items[swapIndex]] = [items[swapIndex], items[index]];
	}
	return items;
}

function pickQuestion() {
	if (questionDeck.length === 0) {
		questionDeck = shuffle(getQuestionSet().map((_, index) => index));
		if (questionDeck.length > 1 && questionDeck.at(-1) === lastQuestionIndex) {
			[questionDeck[0], questionDeck[questionDeck.length - 1]] = [questionDeck.at(-1), questionDeck[0]];
		}
	}
	lastQuestionIndex = questionDeck.pop();
	return getQuestionSet()[lastQuestionIndex];
}

function showQuestion() {
	if (mode === "defi" && questionIndex >= 10) return finishGame("Défi terminé.");
	answered = false;
	currentQuestion = pickQuestion();
	if (currentQuestion.type === "rhythm-copy") return showRhythmCopy();
	if (currentQuestion.type === "staff-write") return showStaffWrite();
	if (currentQuestion.type === "cycle-order") return showCycleOrder();
	if (currentQuestion.type === "keyboard") return showKeyboard();
	const progress = mode === "defi" ? `Question ${questionIndex + 1} / 10` : `Question ${questionIndex + 1}`;
	const choicesClass = currentQuestion.type === "rhythm-listen" ? " options rhythm-listen-options" : " options";
	const choices = currentQuestion.choices.map((choice, index) => {
		const label = currentQuestion.type === "rhythm-listen" && currentQuestion.choiceNotation?.[index]
			? currentQuestion.choiceNotation[index]
			: choice;
		return `<button class="answer-button" type="button" data-answer="${index}">${label}</button>`;
	}).join("");
	const visual = currentQuestion.pattern
		? renderRhythmTransport(currentQuestion.pattern)
		: currentQuestion.staffSteps
			? renderIntervalStaff()
			: currentQuestion.staffStep !== undefined
				? `<div class="visual staff" aria-label="Note sur une portée de cinq lignes en clé de sol"><span class="staff-clef">𝄞</span><span class="staff-lines"><i class="staff-note" style="--step:${currentQuestion.staffStep}"></i></span></div>`
				: currentQuestion.visual ? `<div class="visual" aria-label="Notation musicale">${currentQuestion.visual}</div>` : "";
	const listenButton = currentQuestion.audio || currentQuestion.pattern
		? `<div class="melody-transport"><div class="metronome" id="metronome" aria-hidden="true">4/4</div><span class="listen-status" id="listen-status" aria-live="polite"></span></div><button class="action-button listen-button" id="listen" type="button">Écouter</button>` : "";
	const referenceButton = page.dataset.game === "dictee-melodique" && (mode === "apprentissage" || questionIndex === 0)
		? `<button class="action-button reference-button" id="reference" type="button">Écouter la note de référence · Do</button>` : "";
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">${mode === "apprentissage" ? "Apprentissage" : mode === "defi" ? "Défi" : "Survie"}</span><span class="progress">${progress} · <span id="timer" class="timer">${mode === "survie" ? `${secondsLeft} s` : ""}</span></span></div><h2 class="question">${currentQuestion.prompt}</h2>${visual}${referenceButton}${listenButton}<div class="${choicesClass.trim()}">${choices}</div><p class="feedback" id="feedback" aria-live="polite"></p><div class="panel-bottom"><span class="score">Bonnes réponses : ${score}</span><button class="action-button" id="next-question" type="button" disabled>${mode === "apprentissage" ? "Question suivante" : "Continuer"}</button></div>`;
	panel.querySelectorAll(".answer-button").forEach(button => button.addEventListener("click", () => answer(Number(button.dataset.answer), button)));
	panel.querySelector("#next-question").addEventListener("click", showQuestion);
	panel.querySelector("#listen")?.addEventListener("click", () => {
		if (!currentQuestion.pattern) return startMelodyListen(currentQuestion.audio, page.dataset.game === "dictee-melodique" ? 0.8 : 0.4);
		startRhythmListen(currentQuestion.pattern);
	});
	panel.querySelector("#reference")?.addEventListener("click", () => playNotes([0], 0.9));
}

function renderIntervalStaff() {
	const notes = currentQuestion.staffSteps.map((step, index) => `<i class="staff-note interval-note" style="--step:${step};--place:${index}"></i>`).join("");
	const labels = currentQuestion.noteLabels.map(note => `<span>${note}</span>`).join("");
	return `<div class="interval-notation"><div class="visual staff" aria-label="Portée de cinq lignes en clé de sol"><span class="staff-clef">𝄞</span><span class="staff-lines">${notes}</span></div><div class="note-labels">${labels}</div></div>`;
}

function showStaffWrite() {
	const progress = mode === "defi" ? `Question ${questionIndex + 1} / 10` : `Question ${questionIndex + 1}`;
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">${mode === "apprentissage" ? "Apprentissage" : mode === "defi" ? "Défi" : "Survie"}</span><span class="progress">${progress} · <span id="timer" class="timer">${mode === "survie" ? `${secondsLeft} s` : ""}</span></span></div><h2 class="question">${currentQuestion.prompt}</h2><p class="staff-hint">Glissez la note sur l'endroit voulu, ou cliquez sur la portée.</p><div class="staff-write-area"><span class="staff-clef">𝄞</span><div class="staff-board${currentQuestion.targetStep < 0 ? " has-ledger" : ""}" role="img" aria-label="Portée de cinq lignes, clé de sol"><i class="ledger-line"></i></div><button class="staff-note-token" type="button" draggable="true" aria-label="Note à placer : ${currentQuestion.note}">${currentQuestion.note}</button></div><p class="feedback" id="feedback" aria-live="polite"></p><div class="panel-bottom"><span class="score">Bonnes réponses : ${score}</span><button class="action-button" id="next-question" type="button" disabled>Question suivante</button></div>`;
	const board = panel.querySelector(".staff-board");
	const token = panel.querySelector(".staff-note-token");
	const placeNote = event => {
		const bounds = board.getBoundingClientRect();
		const step = Math.round((bounds.bottom - event.clientY - 1) / 6);
		const selectedStep = Math.max(-1, Math.min(8, step));
		board.style.setProperty("--placed-step", selectedStep);
		grade(selectedStep === currentQuestion.targetStep);
	};
	token.addEventListener("dragstart", event => event.dataTransfer.setData("text/plain", "note"));
	board.addEventListener("dragover", event => event.preventDefault());
	board.addEventListener("drop", event => { event.preventDefault(); placeNote(event); });
	board.addEventListener("click", placeNote);
	panel.querySelector("#next-question").addEventListener("click", showQuestion);
}

function showKeyboard() {
	const progress = mode === "defi" ? `Question ${questionIndex + 1} / 10` : `Question ${questionIndex + 1}`;
	const noteNames = ["Do", "Do♯", "Ré", "Ré♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
	const whiteIndices = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19, 21, 23, 24];
	const showLabels = mode === "apprentissage";
	const whiteKeys = whiteIndices.map((index, position) => {
		const note = `${noteNames[index % 12]}${4 + Math.floor(index / 12)}`;
		return `<button class="keyboard-key white-key" type="button" data-key="${index}" aria-label="Touche blanche ${position + 1}">${showLabels ? note : ""}</button>`;
	}).join("");
	const blackKeys = Array.from({ length: 25 }, (_, index) => index).filter(index => !whiteIndices.includes(index)).map(index => {
		const before = whiteIndices.filter(white => white < index).length;
		const note = `${noteNames[index % 12]}${4 + Math.floor(index / 12)}`;
		return `<button class="keyboard-key black-key" type="button" data-key="${index}" style="--white-before:${before}" aria-label="Touche noire">${showLabels ? note : ""}</button>`;
	}).join("");
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">${mode === "apprentissage" ? "Apprentissage" : mode === "defi" ? "Défi" : "Survie"}</span><span class="progress">${progress} · <span id="timer" class="timer">${mode === "survie" ? `${secondsLeft} s` : ""}</span></span></div><h2 class="question">${currentQuestion.prompt}</h2><p class="staff-hint">Clavier sur deux octaves, de Do4 à Do6.</p><div class="piano-board" aria-label="Clavier de piano sur deux octaves">${whiteKeys}${blackKeys}</div><p class="feedback" id="feedback" aria-live="polite"></p><div class="panel-bottom"><span class="score">Bonnes réponses : ${score}</span><button class="action-button" id="next-question" type="button" disabled>Question suivante</button></div>`;
	panel.querySelectorAll(".keyboard-key").forEach(button => button.addEventListener("click", () => grade(Number(button.dataset.key) === currentQuestion.targetIndex, button)));
	panel.querySelector("#next-question").addEventListener("click", showQuestion);
}

function showCycleOrder() {
	const progress = mode === "defi" ? `Question ${questionIndex + 1} / 10` : `Question ${questionIndex + 1}`;
	let selectedIndex = currentQuestion.startIndex;
	const nodes = currentQuestion.sequence.map((note, index) => `<span class="cycle-node${index === selectedIndex ? " selected" : ""}" data-index="${index}" style="--angle:${index * (360 / currentQuestion.sequence.length)}deg">${note}</span>`).join("");
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">${mode === "apprentissage" ? "Apprentissage" : mode === "defi" ? "Défi" : "Survie"}</span><span class="progress">${progress} · <span id="timer" class="timer">${mode === "survie" ? `${secondsLeft} s` : ""}</span></span></div><h2 class="question">${currentQuestion.prompt}</h2><div class="cycle-wheel">${nodes}</div><div class="cycle-controls"><button class="answer-button" id="cycle-prev" type="button" aria-label="Altération précédente">←</button><span id="cycle-current">${currentQuestion.sequence[selectedIndex]}</span><button class="answer-button" id="cycle-next" type="button" aria-label="Altération suivante">→</button><button class="action-button" id="cycle-submit" type="button">Placer cette altération</button></div><p class="feedback" id="feedback" aria-live="polite"></p><div class="panel-bottom"><span class="score">Bonnes réponses : ${score}</span><button class="action-button" id="next-question" type="button" disabled>Question suivante</button></div>`;
	const updateSelection = direction => {
		selectedIndex = (selectedIndex + direction + currentQuestion.sequence.length) % currentQuestion.sequence.length;
		panel.querySelectorAll(".cycle-node").forEach(node => node.classList.toggle("selected", Number(node.dataset.index) === selectedIndex));
		panel.querySelector("#cycle-current").textContent = currentQuestion.sequence[selectedIndex];
	};
	panel.querySelector("#cycle-prev").addEventListener("click", () => updateSelection(-1));
	panel.querySelector("#cycle-next").addEventListener("click", () => updateSelection(1));
	panel.querySelector("#cycle-submit").addEventListener("click", () => grade(selectedIndex === currentQuestion.targetIndex));
	panel.querySelector("#next-question").addEventListener("click", showQuestion);
}

function showRhythmCopy() {
	if (mode === "apprentissage") return showRhythmCopyChoice();
	const progress = mode === "defi" ? `Question ${questionIndex + 1} / 10` : `Question ${questionIndex + 1}`;
	const transport = renderRhythmTransport();
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">${mode === "apprentissage" ? "Apprentissage" : mode === "defi" ? "Défi" : "Survie"}</span><span class="progress">${progress} · <span id="timer" class="timer">${mode === "survie" ? `${secondsLeft} s` : ""}</span></span></div><h2 class="question">${currentQuestion.prompt}</h2>${transport}<button class="action-button" id="listen" type="button">Écouter le rythme</button><div class="rhythm-response"><p id="rhythm-status" class="feedback">Écoutez le motif, puis lancez l'enregistrement.</p><button class="answer-button" id="record" type="button">Commencer à taper</button><button class="answer-button" id="tap" type="button" disabled>Frapper · Espace</button></div><p class="transcription">Motif tapé : <output id="rhythm-transcription">…</output></p><p class="feedback" id="feedback" aria-live="polite"></p><div class="panel-bottom"><span class="score">Bonnes réponses : ${score}</span><button class="action-button" id="next-question" type="button" disabled>Question suivante</button></div>`;
	panel.querySelector("#listen").addEventListener("click", () => startRhythmListen(currentQuestion.pattern));
	panel.querySelector("#next-question").addEventListener("click", showQuestion);
	panel.querySelector("#record").addEventListener("click", beginRhythmRecording);
}

function showRhythmCopyChoice() {
	const progress = `Question ${questionIndex + 1}`;
	const transport = renderRhythmTransport();
	const set = getQuestionSet().filter(question => question.type === "rhythm-copy");
	const distractors = shuffle(set.filter(question => question.pattern !== currentQuestion.pattern).slice()).slice(0, 2);
	const choices = shuffle([{ pattern: currentQuestion.pattern, correct: true }, ...distractors.map(question => ({ pattern: question.pattern, correct: false }))]);
	const notation = pattern => pattern.map((beat, index) => {
		const duration = index === pattern.length - 1 ? 1 : pattern[index + 1] - beat;
		if (duration === 0.5) return "♪";
		if (duration === 1) return "♩";
		return "𝅗𝅥";
	}).join(" ");
	const buttons = choices.map((choice, index) => `<button class="answer-button" type="button" data-answer="${index}" data-correct="${choice.correct}">${notation(choice.pattern)}</button>`).join("");
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">Apprentissage</span><span class="progress">${progress}</span></div><h2 class="question">Écoutez puis choisissez le motif entendu.</h2>${transport}<button class="action-button listen-button" id="listen" type="button">Écouter le rythme</button><div class="options rhythm-options">${buttons}</div><p class="feedback" id="feedback" aria-live="polite"></p><div class="panel-bottom"><span class="score">Bonnes réponses : ${score}</span><button class="action-button" id="next-question" type="button" disabled>Question suivante</button></div>`;
	panel.querySelector("#listen").addEventListener("click", () => startRhythmListen(currentQuestion.pattern));
	panel.querySelectorAll(".answer-button").forEach(button => button.addEventListener("click", () => grade(button.dataset.correct === "true", button)));
	panel.querySelector("#next-question").addEventListener("click", showQuestion);
}

function renderRhythmTransport(pattern = []) {
	const lastBeat = pattern.length ? Math.max(...pattern) : 3;
	const beatsNeeded = lastBeat <= 3 ? 4 : lastBeat <= 7 ? Math.ceil(lastBeat + 1) : 8;
	const subdivisionCount = beatsNeeded * 2;
	const subdivisions = Array.from({ length: subdivisionCount }, (_, index) => `<span class="subdivision" data-subdivision="${index}"></span>`).join("");
	const meter = beatsNeeded === 4 ? "4/4" : `${beatsNeeded}/4`;
	return `<div class="rhythm-transport"><div class="metronome" id="metronome" aria-hidden="true">${meter}</div><div class="rhythm-measure" style="grid-template-columns:repeat(${subdivisionCount},minmax(0,1fr))" aria-label="Mesure à ${beatsNeeded} temps, ${subdivisionCount} demi-pulsations">${subdivisions}</div></div>`;
}

function animateRhythmTransport(pattern, metronome) {
	const measure = panel.querySelector(".rhythm-measure");
	measure?.querySelectorAll(".subdivision").forEach(cell => {
		cell.classList.remove("hit", "expected-hit");
		for (const beat of pattern) {
			if (Number(cell.dataset.subdivision) === Math.round(beat * 2)) cell.classList.add("expected-hit");
		}
	});
	for (let beat = 0; beat < 4; beat++) {
		setTimeout(() => {
			if (metronome) {
				metronome.textContent = String(beat + 1);
				metronome.classList.add("beat");
				setTimeout(() => metronome.classList.remove("beat"), 120);
			}
			measure?.querySelectorAll(".subdivision").forEach(cell => cell.classList.remove("beat"));
			measure?.querySelectorAll(`[data-subdivision="${beat * 2}"], [data-subdivision="${beat * 2 + 1}"]`).forEach(cell => cell.classList.add("beat"));
		}, beat * 500);
	}
	for (const beat of pattern) {
		setTimeout(() => {
			const subdivision = Math.round(beat * 2);
			const hit = measure?.querySelector(`[data-subdivision="${subdivision}"]`);
			if (hit) {
				hit.classList.remove("expected-hit");
				hit.classList.add("hit");
			}
		}, beat * 500);
	}
}

function startRhythmListen(pattern) {
	const button = panel.querySelector("#listen");
	const metronome = panel.querySelector("#metronome");
	const status = panel.querySelector("#rhythm-status");
	if (button) button.disabled = true;
	startCountIn(metronome, () => {
		animateRhythmTransport(pattern, metronome);
		playRhythm(pattern);
		if (status) status.textContent = "Le motif est en cours. Préparez votre frappe.";
		setTimeout(() => {
			if (button) button.disabled = false;
			if (status) status.textContent = "Écoutez le motif, puis lancez l'enregistrement.";
		}, (Math.max(...pattern) * 500) + 500);
	}, status);
}

function startCountIn(metronome, onComplete, status) {
	clearInterval(countInId);
	let count = 4;
	const beat = () => {
		if (count > 0) {
			if (metronome) {
				metronome.textContent = String(count);
				metronome.classList.add("beat");
				metronome.classList.toggle("swing-right", count % 2 === 0);
				metronome.classList.toggle("swing-left", count % 2 !== 0);
				setTimeout(() => metronome?.classList.remove("beat"), 120);
			}
			if (status) status.textContent = `Mesure à vide : ${count}`;
			playClick();
			count--;
			if (count === 0) {
				clearInterval(countInId);
				setTimeout(() => {
					if (metronome) metronome.textContent = "♪";
					onComplete?.();
				}, 500);
			}
		}
	};
	beat();
	countInId = setInterval(beat, 500);
}

function beginRhythmRecording() {
	const taps = [];
	const recordButton = panel.querySelector("#record");
	const tapButton = panel.querySelector("#tap");
	const status = panel.querySelector("#rhythm-status");
	const metronome = panel.querySelector("#metronome");
	recordButton.disabled = true;
	status.textContent = "Préparez-vous : une mesure à vide précède votre départ.";
	startCountIn(metronome, () => {
		tapButton.disabled = false;
		status.textContent = "Partez ! Tapez le motif avec Espace ou le bouton.";
		let recordingBeat = 1;
		const recordingMeasure = panel.querySelector(".rhythm-measure");
		const advanceRecordingBeat = () => {
			metronome.textContent = String(recordingBeat);
			metronome.classList.add("beat");
			metronome.classList.toggle("swing-right", recordingBeat % 2 === 0);
			metronome.classList.toggle("swing-left", recordingBeat % 2 !== 0);
			setTimeout(() => metronome?.classList.remove("beat"), 120);
			recordingMeasure?.querySelectorAll(".subdivision").forEach(cell => cell.classList.remove("beat"));
			recordingMeasure?.querySelectorAll(`[data-subdivision="${(recordingBeat - 1) * 2}"], [data-subdivision="${(recordingBeat - 1) * 2 + 1}"]`).forEach(cell => cell.classList.add("beat"));
			recordingBeat = recordingBeat === 4 ? 1 : recordingBeat + 1;
		};
		advanceRecordingBeat();
		countInId = setInterval(advanceRecordingBeat, 500);
	}, status);
	const recordTap = () => {
		if (answered || tapButton.disabled) return;
		taps.push(performance.now());
		status.textContent = `Frappe ${taps.length} / ${currentQuestion.pattern.length}`;
		const transcription = panel.querySelector("#rhythm-transcription");
		const measure = panel.querySelector(".rhythm-measure");
		const elapsedFromStart = taps.at(-1) - taps[0];
		const subdivision = taps.length === 1 ? 0 : Math.max(1, Math.round(elapsedFromStart / 250));
		measure?.querySelector(`[data-subdivision="${Math.min(7, subdivision)}"]`)?.classList.add("hit");
		transcription.textContent = taps.length === 1
			? "Temps 1"
			: `${taps.map((time, index) => index === 0 ? "1" : ` ${Math.floor((time - taps[0]) / 500) + 1}${((time - taps[0]) % 500) >= 250 ? " et" : ""}`).join(" · ")}`;
		if (taps.length >= currentQuestion.pattern.length) {
			tapButton.disabled = true;
			const expected = currentQuestion.pattern.slice(1).map((beat, index) => (beat - currentQuestion.pattern[index]) * 500);
			const actual = taps.slice(1).map((time, index) => time - taps[index]);
			grade(expected.length === actual.length && expected.every((duration, index) => Math.abs(duration - actual[index]) <= 170));
		}
	};
	tapButton.addEventListener("click", recordTap);
	page.onkeydown = event => {
		if (event.code === "Space" && !event.repeat) {
			event.preventDefault();
			recordTap();
		}
	};
}

function answer(choice, button) {
	if (answered) return;
	grade(choice === currentQuestion.answer, button);
}

function grade(correct, button) {
	if (answered) return;
	answered = true;
	clearInterval(countInId);
	page.onkeydown = null;
	if (correct) score++;
	for (const option of panel.querySelectorAll(".answer-button, .keyboard-key")) {
		option.disabled = true;
		const expected = currentQuestion.targetIndex ?? currentQuestion.answer;
		if (expected !== undefined && Number(option.dataset.answer ?? option.dataset.key) === expected) option.classList.add("correct");
		if (option.dataset.correct === "true") option.classList.add("correct");
	}
	const staffBoard = panel.querySelector(".staff-board");
	if (staffBoard) staffBoard.classList.add(correct ? "correct" : "incorrect");
	if (!correct && button) button.classList.add("incorrect");
	const feedback = panel.querySelector("#feedback");
	feedback.className = `feedback ${correct ? "good" : "bad"}`;
	feedback.textContent = `${correct ? "Bonne réponse." : "Pas tout à fait."} ${currentQuestion.explanation}${currentQuestion.notation ? ` Notation exacte : ${currentQuestion.notation}.` : ""}`;
	panel.querySelector(".score").textContent = `Bonnes réponses : ${score}`;
	questionIndex++;
	const next = panel.querySelector("#next-question");
	if (!next) return;
	if (mode === "survie" && !correct) {
		next.disabled = false;
		next.textContent = "Voir le résultat";
		next.addEventListener("click", () => finishGame("Une erreur met fin à la partie de survie."), { once: true });
	} else {
		next.disabled = false;
		if (mode === "defi" && questionIndex === 10) next.textContent = "Voir le résultat";
	}
}

function playRhythm(pattern, delayMeasure = 0) {
	const audio = new (window.AudioContext || window.webkitAudioContext)();
	audio.resume();
	const startDelay = delayMeasure * 0.5;
	for (const beat of pattern) {
		const oscillator = audio.createOscillator();
		const gain = audio.createGain();
		oscillator.frequency.value = 880;
		gain.gain.setValueAtTime(0.0001, audio.currentTime + startDelay + beat * 0.5);
		gain.gain.exponentialRampToValueAtTime(0.22, audio.currentTime + startDelay + beat * 0.5 + 0.005);
		gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + startDelay + beat * 0.5 + 0.08);
		oscillator.connect(gain).connect(audio.destination);
		oscillator.start(audio.currentTime + startDelay + beat * 0.5);
		oscillator.stop(audio.currentTime + startDelay + beat * 0.5 + 0.09);
	}
	setTimeout(() => audio.close(), (startDelay * 1000) + (Math.max(...pattern) * 500) + 300);
}

function playClick() {
	const audio = new (window.AudioContext || window.webkitAudioContext)();
	audio.resume();
	const oscillator = audio.createOscillator();
	const gain = audio.createGain();
	oscillator.frequency.value = 1000;
	gain.gain.setValueAtTime(0.18, audio.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.06);
	oscillator.connect(gain).connect(audio.destination);
	oscillator.start();
	oscillator.stop(audio.currentTime + 0.07);
	setTimeout(() => audio.close(), 150);
}

function startMelodyListen(notes, noteDuration = 0.4) {
	const button = panel.querySelector("#listen");
	const metronome = panel.querySelector("#metronome");
	const status = panel.querySelector("#listen-status");
	if (button) button.disabled = true;
	let count = 4;
	clearInterval(countInId);
	const beat = () => {
		if (count > 0) {
			if (metronome) {
				metronome.textContent = String(count);
				metronome.classList.toggle("swing-right", count % 2 === 0);
				metronome.classList.toggle("swing-left", count % 2 !== 0);
				metronome.classList.add("beat");
				setTimeout(() => metronome?.classList.remove("beat"), 120);
			}
			if (status) status.textContent = `Compte à rebours : ${count}`;
			playClick();
			count--;
			if (count === 0) {
				clearInterval(countInId);
				setTimeout(() => {
					if (metronome) metronome.textContent = "♪";
					if (status) status.textContent = "Écoutez les deux notes.";
					playNotes(notes, noteDuration);
					setTimeout(() => {
						if (button) button.disabled = false;
						if (status) status.textContent = "";
					}, Math.max(1200, notes.length * (noteDuration + 550) * 1000));
				}, 500);
			}
		}
	};
	beat();
	countInId = setInterval(beat, 500);
}

function playNotes(notes, noteDuration = 0.4) {
	const audio = new (window.AudioContext || window.webkitAudioContext)();
	audio.resume();
	const gap = noteDuration >= 0.8 ? 0.25 : 0.15;
	notes.forEach((semitone, index) => {
		const oscillator = audio.createOscillator();
		const gain = audio.createGain();
		const start = audio.currentTime + index * (noteDuration + gap);
		oscillator.frequency.value = 261.63 * (2 ** (semitone / 12));
		gain.gain.setValueAtTime(0.0001, start);
		gain.gain.exponentialRampToValueAtTime(0.18, start + 0.015);
		gain.gain.exponentialRampToValueAtTime(0.0001, start + noteDuration);
		oscillator.connect(gain).connect(audio.destination);
		oscillator.start(start);
		oscillator.stop(start + noteDuration + 0.02);
	});
	const durationMs = (notes.length * (noteDuration + gap) + 0.2) * 1000;
	setTimeout(() => audio.close(), durationMs);
}

function finishGame(message) {
	clearInterval(timerId);
	const total = mode === "defi" ? 10 : questionIndex;
	panel.innerHTML = `<div class="panel-top"><span class="mode-name">${mode === "defi" ? "Défi" : "Survie"}</span><span class="progress">Bilan</span></div><h2 class="result-title">${message}</h2><p class="result-detail">Votre score : ${score} ${score === 1 ? "bonne réponse" : "bonnes réponses"}${total ? ` sur ${total}` : ""}.</p><button class="action-button" id="restart" type="button">Rejouer</button>`;
	panel.querySelector("#restart").addEventListener("click", startGame);
}

for (const button of modeButtons) button.addEventListener("click", () => setMode(button.dataset.mode));