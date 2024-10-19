export default function isOwnerHelper(currUser, entity) {
    return currUser?.id === entity?.owner?.toString();
}