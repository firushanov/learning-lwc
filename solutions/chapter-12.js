// Chapter 12 exercise 1 — optional chaining on the getter (pair with chapter-12.html).
get name() {
    return this.account?.data?.fields?.Name?.value;
}
