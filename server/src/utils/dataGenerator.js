/**
 * Realistic Esports Data Generator (GRID-style Simulation)
 * Generates fictional series, matches, players, and live events.
 */

const { v4: uuidv4 } = require('uuid');

const TEAMS = [
    { name: 'Neon Knights', tag: 'NK', region: 'EU' },
    { name: 'Void Walkers', tag: 'VW', region: 'NA' },
    { name: 'Cyber Dragons', tag: 'CD', region: 'ASIA' },
    { name: 'Iron Phalanx', tag: 'IP', region: 'CIS' },
    { name: 'Shadow Sentinels', tag: 'SS', region: 'BR' },
    { name: 'Aero Aces', tag: 'AA', region: 'OCE' },
    { name: 'Titan Treads', tag: 'TT', region: 'EU' },
    { name: 'Glitch Gamers', tag: 'GG', region: 'NA' }
];

const MAPS = ['Mirage', 'Inferno', 'Dust II', 'Overpass', 'Nuke', 'Ancient', 'Anubis'];

const WEAPONS = [
    { name: 'Phantom', type: 'Rifle' },
    { name: 'Vandal', type: 'Rifle' },
    { name: 'Operator', type: 'Sniper' },
    { name: 'Spectre', type: 'SMG' },
    { name: 'Ghost', type: 'Pistol' }
];

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePlayers(teamTag) {
    const players = [];
    for (let i = 1; i <= 5; i++) {
        players.push({
            id: uuidv4(),
            nickname: `${teamTag}_Player${i}`,
            role: i === 3 ? 'Sniper' : i === 1 ? 'IGL' : 'Rifler',
            stats: {
                rating: (Math.random() * (1.3 - 0.8) + 0.8).toFixed(2),
                adr: getRandomInt(65, 95),
                kpr: (Math.random() * (0.85 - 0.6) + 0.6).toFixed(2)
            }
        });
    }
    return players;
}

function generateMatch(teamA, teamB, matchIndex) {
    const map = MAPS[getRandomInt(0, MAPS.length - 1)];
    const scoreA = getRandomInt(0, 13);
    const scoreB = scoreA === 13 ? getRandomInt(0, 11) : 13;
    
    const events = [];
    // Generate some random kill events
    for (let r = 1; r <= (scoreA + scoreB); r++) {
        const killsInRound = getRandomInt(2, 8);
        for (let k = 0; k < killsInRound; k++) {
            const attackerTeam = Math.random() > 0.5 ? teamA : teamB;
            const victimTeam = attackerTeam === teamA ? teamB : teamA;
            const weapon = WEAPONS[getRandomInt(0, WEAPONS.length - 1)];
            
            events.push({
                type: 'KILL',
                round: r,
                timestamp: Date.now() + (r * 60000) + (k * 5000),
                attacker: attackerTeam.players[getRandomInt(0, 4)].nickname,
                victim: victimTeam.players[getRandomInt(0, 4)].nickname,
                weapon: weapon.name,
                headshot: Math.random() > 0.4
            });
        }
    }

    return {
        id: uuidv4(),
        index: matchIndex,
        map,
        score: { [teamA.tag]: scoreA, [teamB.tag]: scoreB },
        winner: scoreA > scoreB ? teamA.tag : teamB.tag,
        events
    };
}

function generateSeries() {
    const idxA = getRandomInt(0, TEAMS.length - 1);
    let idxB = getRandomInt(0, TEAMS.length - 1);
    while (idxB === idxA) idxB = getRandomInt(0, TEAMS.length - 1);

    const teamA = { ...TEAMS[idxA], id: uuidv4(), players: generatePlayers(TEAMS[idxA].tag) };
    const teamB = { ...TEAMS[idxB], id: uuidv4(), players: generatePlayers(TEAMS[idxB].tag) };

    const matches = [];
    const numMatches = Math.random() > 0.3 ? 3 : 1; // Simulation of Bo3 or Bo1
    
    let winsA = 0;
    let winsB = 0;

    for (let i = 1; i <= numMatches; i++) {
        const match = generateMatch(teamA, teamB, i);
        matches.push(match);
        if (match.winner === teamA.tag) winsA++;
        else winsB++;

        if (numMatches === 3 && (winsA === 2 || winsB === 2)) break;
    }

    return {
        id: uuidv4(),
        competition: 'Nebula Pro League 2026',
        format: `Best of ${numMatches}`,
        teams: { teamA, teamB },
        score: { [teamA.tag]: winsA, [teamB.tag]: winsB },
        winner: winsA > winsB ? teamA.tag : winsB > winsA ? teamB.tag : 'TBD',
        status: winsA === 2 || winsB === 2 || (numMatches === 1 && (winsA || winsB)) ? 'COMPLETED' : 'LIVE',
        matches
    };
}

function generateData(count = 5) {
    const seriesList = [];
    for (let i = 0; i < count; i++) {
        seriesList.push(generateSeries());
    }
    return seriesList;
}

module.exports = { generateData };
