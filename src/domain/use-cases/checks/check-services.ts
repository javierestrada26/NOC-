

interface CheckServicesUseCase {
    execute(url:string): Promise<boolean>;
}

type SuccessCallback = () => void;
type ErrorCallback = (error: Error) => void;

export class CheckServices implements CheckServicesUseCase {

    constructor(
        private readonly successCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback

    ) {}

    public async execute(url: string): Promise<boolean> {

        try {

            const req =  await fetch(url);
            if (!req.ok) {
                throw new Error(`Failed to fetch ${url}`);
            }

            this.successCallback();
            console.log(`Servicio ${url} está funcionando.`);

            return true;
            
        } catch (error) {
            console.error(`Error checking service at ${url}:`, error);
            this.errorCallback(new Error(`Failed to check service at ${url}`));
            return false;
        }

    }
   
}