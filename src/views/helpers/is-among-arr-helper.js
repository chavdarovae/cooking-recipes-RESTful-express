export default function isAmongArrHelper(arr, item) {
	if(!arr?.length) {
		return false;
	}
    return arr?.flatMap(x=>x._id.toString()).includes(item);
}