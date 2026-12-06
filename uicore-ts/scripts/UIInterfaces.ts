export interface UILanguageService {
    
    updateCurrentLanguageKey(): void;
    
    currentLanguageKey: string;
    
    stringForKey(
        key: string,
        languageName: string,
        defaultString: string,
        parameters?: { [x: string]: string | UILocalizedTextObject; }
    ): string;
    
    stringForCurrentLanguage(localizedTextObject: UILocalizedTextObject): string;
    
    
}


export interface UILocalizedTextObject {
    
    [key: string]: string;
    
}


// Text that a view looks up by key and shows again in the current language whenever the language changes.
export interface UILocalizableText {
    
    localizationKey: string;
    defaultString: string;
    parameters?: { [x: string]: string | UILocalizedTextObject; };
    
}
