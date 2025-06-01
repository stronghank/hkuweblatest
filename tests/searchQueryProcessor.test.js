import { processFuseSearchQuery } from "../src/utils/searchQueryProcessor";

test("test1", () => {
    expect(processFuseSearchQuery("=COVID-19", ["title", "author"])).toEqual({
        $or: [{ title: "=COVID-19" }, { author: "=COVID-19" }],
    });
});
