import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const Hero = () => {
  return (
    <section className="pt-24 pb-12 bg-gradient-to-br from-purple-50 to-indigo-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 w-full mb-8 md:mb-0 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Master the Art of Brand Strategy
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              From the House of Magsmen Brand Consultant - Learn the frameworks behind personal and business brand success.
            </p>
            <p className="text-base md:text-lg text-gray-700 mb-8">
              Designed for founders, professionals, and future brand leaders.
            </p>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700 text-base md:text-lg px-6 md:px-8 py-2 md:py-3 w-[200px]">
                  Register Now
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px] max-w-[95vw] w-[95vw] sm:w-auto h-[80vh] p-0 border-none">
                <iframe
                  src="https://forms.zohopublic.in/magsmen1/form/Magsmen/formperma/PKgwiDTFdsDOOnNi5KuGNIRbNmpel3nC0M3CkgV4r8s"
                  frameBorder="0"
                  className="w-full h-full rounded-lg"
                  title="Registration Form"
                ></iframe>
              </DialogContent>
            </Dialog>
          </div>
          <div className="md:w-1/2 w-full mt-6 md:mt-0">
            <div className="rounded-lg overflow-hidden shadow-xl">
              <img 
                src="/lovable-uploads/e4d9a919-5865-44ef-bf76-c0e1f9b9723b.png"
                alt="Brand Strategy Analysis"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
