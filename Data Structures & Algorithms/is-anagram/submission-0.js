class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let sorts = s.split('').sort().join('');
        let sortt = t.split('').sort().join('');
        if (sorts.length !== sortt.length) {
            return false;
        }

        if(sorts === sortt) {
            return true;
        } else {
            return false;
        }

    }  
}