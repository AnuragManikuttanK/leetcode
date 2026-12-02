/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    let re=null;
    let ar=head;
    while(ar!==null){
        let a=ar.next;
        ar.next=re;
        re=ar;
        ar=a;
    }
    return re;
};