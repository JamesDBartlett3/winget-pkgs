export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bitwig.com/download/',
		regex: /Bitwig\s+Studio\s+(?<version>\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.bitwig.com/dl/Bitwig%20Studio/{version}/installer_windows/',
		'https://www.bitwig.com/dl/Bitwig%20Studio/{version}/installer_windowsarm/',
	],
});
