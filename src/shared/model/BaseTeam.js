/**
 * BaseTeam
 *
 * @param {Number} id
 * @param {Number} hue
 */
function BaseTeam(id, hue)
{
    this.id      = id;
    this.hue     = hue;
    this.name    = 'Team ' + id;
    this.color   = BaseTeam.prototype.hslToHex(hue, 100, 50);
    this.players = new Collection();
}

/**
 * Predefined hue palette for maximum contrast
 *
 * @type {Array}
 */
BaseTeam.prototype.hues = [0, 120, 240, 60, 180, 300, 30, 150, 270, 90, 210, 330];

/**
 * Hue range: players must pick colors within +/- this many degrees of team hue
 *
 * @type {Number}
 */
BaseTeam.prototype.hueRange = 30;

/**
 * Add player
 *
 * @param {BasePlayer} player
 *
 * @return {Boolean}
 */
BaseTeam.prototype.addPlayer = function(player)
{
    return this.players.add(player);
};

/**
 * Remove player
 *
 * @param {BasePlayer} player
 *
 * @return {Boolean}
 */
BaseTeam.prototype.removePlayer = function(player)
{
    return this.players.remove(player);
};

/**
 * Equal
 *
 * @param {BaseTeam} team
 *
 * @return {Boolean}
 */
BaseTeam.prototype.equal = function(team)
{
    return this.id === team.id;
};

/**
 * Convert HSL to hex color
 *
 * @param {Number} h Hue (0-360)
 * @param {Number} s Saturation (0-100)
 * @param {Number} l Lightness (0-100)
 *
 * @return {String}
 */
BaseTeam.prototype.hslToHex = function(h, s, l)
{
    h = h / 360;
    s = s / 100;
    l = l / 100;

    var r, g, b;

    if (s === 0) {
        r = g = b = l;
    } else {
        var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
        var p = 2 * l - q;

        r = BaseTeam.prototype.hueToRgb(p, q, h + 1/3);
        g = BaseTeam.prototype.hueToRgb(p, q, h);
        b = BaseTeam.prototype.hueToRgb(p, q, h - 1/3);
    }

    var toHex = function(c) {
        var hex = Math.round(c * 255).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };

    return '#' + toHex(r) + toHex(g) + toHex(b);
};

/**
 * Helper for HSL to RGB conversion
 *
 * @param {Number} p
 * @param {Number} q
 * @param {Number} t
 *
 * @return {Number}
 */
BaseTeam.prototype.hueToRgb = function(p, q, t)
{
    if (t < 0) { t += 1; }
    if (t > 1) { t -= 1; }
    if (t < 1/6) { return p + (q - p) * 6 * t; }
    if (t < 1/2) { return q; }
    if (t < 2/3) { return p + (q - p) * (2/3 - t) * 6; }

    return p;
};

/**
 * Convert hex color to HSL
 *
 * @param {String} hex
 *
 * @return {Array} [h, s, l] where h is 0-360, s and l are 0-100
 */
BaseTeam.prototype.hexToHsl = function(hex)
{
    var result = /^#?([a-fA-F0-9]{2})([a-fA-F0-9]{2})([a-fA-F0-9]{2})$/.exec(hex);

    if (!result) {
        return null;
    }

    var r = parseInt(result[1], 16) / 255;
    var g = parseInt(result[2], 16) / 255;
    var b = parseInt(result[3], 16) / 255;

    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        var d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        if (max === r) {
            h = (g - b) / d + (g < b ? 6 : 0);
        } else if (max === g) {
            h = (b - r) / d + 2;
        } else {
            h = (r - g) / d + 4;
        }

        h = h / 6;
    }

    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
};

/**
 * Validate that a color is within the team hue range
 *
 * @param {String} hex
 * @param {Number} teamHue
 *
 * @return {Boolean}
 */
BaseTeam.prototype.validateTeamColor = function(hex, teamHue)
{
    var hsl = BaseTeam.prototype.hexToHsl(hex);

    if (!hsl) {
        return false;
    }

    var colorHue = hsl[0];
    var diff = Math.abs(colorHue - teamHue);

    if (diff > 180) {
        diff = 360 - diff;
    }

    return diff <= BaseTeam.prototype.hueRange;
};

/**
 * Generate a random color within the team hue range
 *
 * @param {Number} teamHue
 *
 * @return {String}
 */
BaseTeam.prototype.getRandomTeamColor = function(teamHue)
{
    var hueOffset = (Math.random() * 2 - 1) * BaseTeam.prototype.hueRange;
    var hue = (teamHue + hueOffset + 360) % 360;
    var saturation = 60 + Math.random() * 40;
    var lightness = 45 + Math.random() * 25;

    return BaseTeam.prototype.hslToHex(hue, saturation, lightness);
};

/**
 * Serialize
 *
 * @return {Object}
 */
BaseTeam.prototype.serialize = function()
{
    return {
        id: this.id,
        name: this.name,
        hue: this.hue,
        color: this.color
    };
};
