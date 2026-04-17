/**
* Rate Limiter Challenge
*
* You're building a middleware for rate limiting API requests.
* This code has some bugs that need to be fixed.
*
* The rate limiter should:
* - Allow a maximum number of requests per user within a time window
* - Block requests that exceed the limit
* - Clean up old request records to prevent memory leaks
*
* Tasks:
* 1. Identify and fix the bugs in the code
* 2. Add a method `getRemainingRequests(userId)` that returns how many requests a user has left
*
*/
 
class RateLimiter {
  constructor(maxRequests, windowMs) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = {};
    setInterval(()=>{
      const now = Date.now();
      Object.keys(this.requests).forEach((userId)=>{
         this.requests[userId]=this.requests[userId].filter((window)=> this.windowMs + window > now)
      })
    },1000); 
  }
 
  /**
   * Check if a request from a user should be allowed
   * @param {string} userId - The user making the request
   * @returns {boolean} - true if allowed, false if rate limited
   */
  isAllowed(userId) {
    const now = Date.now();
    
    if (!this.requests[userId]) {
      this.requests[userId] = [];
    }

      this.requests[userId] = this.requests[userId].filter((window)=>
        this.windowMs+ window > now)
    
     this.requests[userId].push(now);
    
    if (this.requests[userId].length > this.maxRequests) {
      return false;
    }
    // this.requests[userId].push(now);    
    return true;
  }
  getRemainingRequests(userId){
    if(!this.requests[userId]){
      return this.maxRequests;
    }
    return this.maxRequests-this.requests[userId].length;
  }
}
 
// Example usage
const limiter = new RateLimiter(5, 60000); // 5 requests per minute
 65
 
// Simulate some requests
console.log(limiter.isAllowed('user1')); // Should be true
console.log(limiter.isAllowed('user1')); // Should be true
console.log(limiter.isAllowed('user1')); // Should be true
console.log(limiter.isAllowed('user1')); // Should be true
console.log(limiter.isAllowed('user1')); // Should be true
console.log(limiter.isAllowed('user1')); // Should be false (6th request)
