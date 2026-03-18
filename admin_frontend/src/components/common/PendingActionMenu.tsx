import { MoreHorizontal, Ban, CheckCircle } from "lucide-react";
import { Button } from "../ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useTranslation } from "../../language/LanguageContext";

interface PendingActionMenuProps {
    onApprove: () => void;
    onReject: () => void;
}

export default function PendingActionMenu({
    onApprove,
    onReject,
}: PendingActionMenuProps) {
    const { t } = useTranslation();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">{t("pendingActionMenu.openMenu")}</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onApprove} className="cursor-pointer text-green-600 focus:text-green-700">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {t("pendingActionMenu.accept")}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onReject} className="cursor-pointer text-red-600 focus:text-red-700">
                    <Ban className="mr-2 h-4 w-4" />
                    {t("pendingActionMenu.reject")}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
