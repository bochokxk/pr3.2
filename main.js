
const player = { name: 'Pikachu', maxHp: 100, hp: 100, nameEl: 'name-character', textEl: 'health-character', barEl: 'progressbar-character' };
const enemy1 = { name: 'Charmander', maxHp: 100, hp: 100, nameEl: 'name-enemy', textEl: 'health-enemy', barEl: 'progressbar-enemy' };
const enemy2 = { name: 'Bulbasaur', maxHp: 100, hp: 100, nameEl: 'name-enemy2', textEl: 'health-enemy2', barEl: 'progressbar-enemy2' };

function el(id) { return document.getElementById(id); }

function random(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }


const fighterMethods = {
    takeDamage(amount) {
        this.hp = Math.max(0, this.hp - amount);
        this.updateUI();
    },
    updateUI() {
        const nameElem = el(this.nameEl);
        const textElem = el(this.textEl);
        const barElem = el(this.barEl);
        if (nameElem) nameElem.textContent = this.name;
        if (textElem) textElem.textContent = this.hp + ' / ' + this.maxHp;
        if (barElem) {
            const pct = Math.round((this.hp / this.maxHp) * 100);
            barElem.style.width = pct + '%';
            barElem.classList.remove('low', 'critical');
            if (pct <= 25) barElem.classList.add('critical');
            else if (pct <= 50) barElem.classList.add('low');
        }
    },
    attack(target, minDmg, maxDmg) {
        const dmg = random(minDmg, maxDmg);

        if (typeof target.takeDamage === 'function') target.takeDamage(dmg);
        else {
 
            target.hp = Math.max(0, target.hp - dmg);
        }
        console.log(this.name + ' -> ' + target.name + ' : -' + dmg);
    }
};


Object.assign(player, fighterMethods);
Object.assign(enemy1, fighterMethods);
Object.assign(enemy2, fighterMethods);

document.addEventListener('DOMContentLoaded', () => {
    player.updateUI();
    enemy1.updateUI();
    enemy2.updateUI();

    const btnKick = el('btn-kick');
    if (btnKick) btnKick.addEventListener('click', () => player.attack(enemy1, 8, 14));

    const btnSpecial = el('btn-special');
    if (btnSpecial) btnSpecial.addEventListener('click', () => player.attack(enemy2, 15, 25));

    const btnBattle = el('btn-battle');
    if (btnBattle) btnBattle.addEventListener('click', () => {
        const d1 = random(5, 20);
        const d2 = random(5, 20);
        enemy1.takeDamage(d1);
        enemy2.takeDamage(d2);
        console.log('Battle: ' + enemy1.name + ' -' + d1 + ', ' + enemy2.name + ' -' + d2);
    });
});
