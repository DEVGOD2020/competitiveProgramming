function hasRepeatedTag(tagNumbers) {
    return new Set(tagNumbers).size != tagNumbers.length;
}