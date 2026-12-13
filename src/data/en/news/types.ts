export interface EnglishNewsTranslation {
    title: string
    summary: string
    body: string[]
    whatChanged: string[]
    whoIsAffected: string
    whatToDo: string[]
    /** Shown above the text when deadlines, prices or facts belong to a past moment. */
    archiveNote?: string
}
