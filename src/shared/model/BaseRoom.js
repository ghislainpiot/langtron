/**
 * Base Room
 */
function BaseRoom(name)
{
    EventEmitter.call(this);

    this.name       = name;
    this.players    = new Collection([], 'id', true);
    this.teams      = new Collection([], 'id', true);
    this.config     = new RoomConfig(this);
    this.nextTeamId = 1;

    this.closeGame = this.closeGame.bind(this);
}

BaseRoom.prototype = Object.create(EventEmitter.prototype);
BaseRoom.prototype.constructor = BaseRoom;

/**
 * Number of player needed to start a room
 *
 * @type {Number}
 */
BaseRoom.prototype.minPlayer = 1;

/**
 * Max length for name
 *
 * @type {Number}
 */
BaseRoom.prototype.maxLength = 25;

/**
 * Launch time
 *
 * @type {Number}
 */
BaseRoom.prototype.launchTime = 5000;

/**
 * Add player
 *
 * @param {Player} player
 */
BaseRoom.prototype.addPlayer = function(player)
{
    return this.players.add(player);
};

/**
 * Equal
 *
 * @param {Room} room
 *
 * @return {Boolean}
 */
BaseRoom.prototype.equal = function(room)
{
    return room ? this.name === room.name : false;
};

/**
 * Is name available?
 *
 * @param {String} name
 */
BaseRoom.prototype.isNameAvailable = function(name)
{
    return !this.players.match(function () { return this.name === name; });
};

/**
 * Remove player
 *
 * @param {Player} player
 */
BaseRoom.prototype.removePlayer = function(player)
{
    return this.players.remove(player);
};

/**
 * Create a new team
 *
 * @return {BaseTeam}
 */
BaseRoom.prototype.createTeam = function()
{
    var hueIndex = this.teams.count() % BaseTeam.prototype.hues.length;
    var hue = BaseTeam.prototype.hues[hueIndex];
    var team = new BaseTeam(this.nextTeamId++, hue);

    this.teams.add(team);

    return team;
};

/**
 * Remove a team
 *
 * @param {BaseTeam} team
 *
 * @return {Boolean}
 */
BaseRoom.prototype.removeTeam = function(team)
{
    return this.teams.remove(team);
};

/**
 * Get team by id
 *
 * @param {Number} id
 *
 * @return {BaseTeam|null}
 */
BaseRoom.prototype.getTeamById = function(id)
{
    return this.teams.getById(id);
};

/**
 * Clear all teams and reset player teams
 */
BaseRoom.prototype.clearTeams = function()
{
    this.teams.clear();

    for (var i = this.players.items.length - 1; i >= 0; i--) {
        this.players.items[i].setTeam(null);
    }
};

/**
 * Is ready
 *
 * @return {Boolean}
 */
BaseRoom.prototype.isReady = function()
{
    if (this.game || this.players.count() < this.minPlayer) {
        return false;
    }

    if (!this.players.filter(function () { return !this.ready; }).isEmpty()) {
        return false;
    }

    if (this.config.teamMode) {
        if (this.teams.count() < 2) {
            return false;
        }

        var unassigned = this.players.filter(function () { return this.team === null; });

        if (!unassigned.isEmpty()) {
            return false;
        }
    }

    return true;
};

/**
 * Start warmpup
 */
BaseRoom.prototype.newGame = function()
{
    if (!this.game) {
        this.game = new Game(this);

        this.game.on('end', this.closeGame);
        this.emit('game:new', {room: this, game: this.game});

        return this.game;
    }

    return null;
};

/**
 * Close game
 */
BaseRoom.prototype.closeGame = function()
{
    if (this.game) {

        delete this.game;

        this.emit('game:end', {room: this});

        this.players = this.players.filter(function () { return this.client; });

        for (var i = this.players.items.length - 1; i >= 0; i--) {
            this.players.items[i].reset();
        }
    }
};

/**
 * Serialize
 *
 * @return {Object}
 */
BaseRoom.prototype.serialize = function(full)
{
    full = typeof(full) === 'undefined' || full;

    var data = {
        name: this.name,
        players: full ? this.players.map(function () { return this.serialize(); }).items : this.players.count(),
        game: this.game ? true : false,
        open: this.config.open
    };

    if (full) {
        data.config = this.config.serialize();
        data.teams = this.teams.map(function () { return this.serialize(); }).items;
    }

    return data;
};
