
var RecentCounter = function() {
    this.requ=[];
};

/** 
 * @param {number} t
 * @return {number}
 */
RecentCounter.prototype.ping = function(t) {
    this.requ.push(t);
    while(this.requ[0]<t-3000){
        this.requ.shift();
    }
    return this.requ.length;
};

/** 
 * Your RecentCounter object will be instantiated and called as such:
 * var obj = new RecentCounter()
 * var param_1 = obj.ping(t)
 */