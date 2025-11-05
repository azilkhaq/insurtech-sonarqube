import { render, screen } from "@testing-library/react";
import TnC from "@/pages/tnc/index";
import { usePageContext } from "@/components/Contexts/PagesContext";
import { useRouter, useParams, useSearchParams } from "next/navigation";

jest.mock("@/pages/tnc/MalaccaTripProtection", () => () => (
  <div data-testid="MalaccaTripProtection" />
));
jest.mock("@/pages/tnc/SeaInsureScreenProtection", () => () => (
  <div data-testid="SeaInsureScreenProtection" />
));
jest.mock("@/pages/tnc/GreatEasternTheftProtection", () => () => (
  <div data-testid="GreatEasternTheftProtection" />
));
jest.mock("@/pages/tnc/MalaccaSiberProtection", () => () => (
  <div data-testid="MalaccaSiberProtection" />
));

jest.mock("@/components/Contexts/PagesContext", () => ({
  usePageContext: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useParams: jest.fn(),
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

describe("TnC Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // Default mock values
    (usePageContext as jest.Mock).mockReturnValue({
      pageTitle: "",
      setPageTitle: jest.fn(),
      hiddenFooter: false,
      setHiddenFooter: jest.fn(),
      loading: false,
      setLoading: jest.fn(),
      setErrorFetching: jest.fn(),
    });

    (useParams as jest.Mock).mockReturnValue({});
    (useRouter as jest.Mock).mockReturnValue({ push: jest.fn() });
    (useSearchParams as jest.Mock).mockReturnValue({
      get: jest.fn().mockReturnValue("dummy-key"),
    });
  });

  it("renders all protection components", () => {
    render(<TnC />);

    expect(screen.getByTestId("SeaInsureScreenProtection")).toBeInTheDocument();
    expect(screen.getByTestId("GreatEasternTheftProtection")).toBeInTheDocument();
    expect(screen.getByTestId("MalaccaSiberProtection")).toBeInTheDocument();
    expect(screen.getByTestId("MalaccaTripProtection")).toBeInTheDocument();
  });

  it("sets page title, hides footer, and triggers loading on mount", () => {
    const mockSetPageTitle = jest.fn();
    const mockSetHiddenFooter = jest.fn();
    const mockSetLoading = jest.fn();

    (usePageContext as jest.Mock).mockReturnValue({
      setPageTitle: mockSetPageTitle,
      setHiddenFooter: mockSetHiddenFooter,
      setLoading: mockSetLoading,
      setErrorFetching: jest.fn(),
    });

    render(<TnC />);

    expect(mockSetLoading).toHaveBeenCalledWith(true);
    expect(mockSetPageTitle).toHaveBeenCalledWith("Syarat dan Ketentuan");
    expect(mockSetHiddenFooter).toHaveBeenCalledWith(true);
  });

  it("renders customer service information", () => {
    render(<TnC />);

    expect(screen.getByText("Layanan Pelanggan")).toBeInTheDocument();
    expect(screen.getByText("Telkomsel")).toBeInTheDocument();
    expect(
      screen.getByText(/Hubungi customer service Telkomsel/i)
    ).toBeInTheDocument();
    expect(screen.getByText("Broker Asuransi")).toBeInTheDocument();
    expect(screen.getByText("Email: cs.id@iglooinsure.com")).toBeInTheDocument();
    expect(screen.getByText("WhatsApp: 0877-6686-0381")).toBeInTheDocument();
    expect(screen.getByText("Call Center: 021-5088-6381")).toBeInTheDocument();
  });
});
